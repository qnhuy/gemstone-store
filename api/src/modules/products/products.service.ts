import { BadRequestException, Injectable, Logger, NotFoundException } from '@nestjs/common'
import {
	CreateProductDto,
	CreateProductTranslationDto,
	CreateProductVariantDto,
} from './dto/create-product.dto.js'
import { UpdateProductDto } from './dto/update-product.dto.js'
import { Locale, ProductStatus, ProductType } from '../../../generated/prisma/enums.js'
import { PRODUCT_ERROR_CODE } from './constants/error-codes.js'
import { resolveUniqueSlug } from '../../common/utils/slug.js'
import { COMMON_ERROR_CODE } from '../../common/constants/error-codes.js'
import { Prisma } from '../../../generated/prisma/client.js'
import {
	findEnTranslation,
	getFallbackLocales,
	resolveTranslation,
	validateTranslationLocals,
} from '../../common/utils/translation.js'
import { QueryProductDto } from './dto/query-product.dto.js'
import { createPaginatedResult, getPaginationParams } from '../../common/utils/pagination.js'
import { UploadService } from '../upload/upload.service.js'
import { CacheService } from '../../common/cache/cache.service.js'
import { PRODUCT_CACHE_KEY } from './constants/cache-keys.js'
import { ProductsRepository } from './products.repository.js'

@Injectable()
export class ProductsService {
	private readonly logger = new Logger(ProductsService.name)

	constructor(
		private readonly productRepository: ProductsRepository,
		private readonly uploadService: UploadService,
		private readonly cache: CacheService,
	) {}

	async create(dto: CreateProductDto) {
		validateTranslationLocals(dto.translations)

		const enTranslation = findEnTranslation<CreateProductTranslationDto>(dto.translations)
		const resolvedSlug = await resolveUniqueSlug({
			customSlug: dto.slug,
			fallbackName: enTranslation.name,
			exists: async (slug) => this.productRepository.existsBySlug(slug),
			allowAutoSuffix: true,
		})

		this.validateBusinessRules(dto)
		const normalizedVariants = this.normalizeVariants(dto.variants)
		await this.assertCatalogRefsExist(dto)

		const data: Prisma.ProductCreateInput = {
			slug: resolvedSlug,
			weight: dto.weight,
			priceOnRequest: dto.priceOnRequest,
			type: dto.type,
			status: dto.status,
			tier: dto.tier,
			images: dto.images,
			origin: dto.origin,
			translations: {
				create: dto.translations,
			},
			variants: {
				create: normalizedVariants,
			},
		}

		if (dto.type === ProductType.GEMSTONE && dto.gemstoneDetails) {
			data.gemstoneDetails = { create: dto.gemstoneDetails }
		}

		if (dto.type === ProductType.JEWELRY && dto.jewelryDetails) {
			data.jewelryDetails = { create: dto.jewelryDetails }
		}

		const newProduct = await this.productRepository.create(data)

		if (newProduct.status !== ProductStatus.DRAFT) {
			await this.cache.bumpVersion(PRODUCT_CACHE_KEY.LIST)
		}

		return newProduct
	}

	private validateBusinessRules(dto: CreateProductDto) {
		// 1. check duplicate sku
		const skus = new Set<string>()
		dto.variants.forEach((variant, index) => {
			if (!dto.priceOnRequest && variant.price === undefined) {
				throw new BadRequestException({
					errorCode: PRODUCT_ERROR_CODE.VARIANT_PRICE_REQUIRED,
					message: `Variant #${index + 1} requires a price when priceOnRequest is false`,
				})
			}

			if (variant.sku) {
				if (skus.has(variant.sku)) {
					throw new BadRequestException({
						errorCode: COMMON_ERROR_CODE.DUPLICATE_SKU,
						message: `SKU ${variant.sku} is duplicated`,
					})
				}
				skus.add(variant.sku)
			}
		})

		// 3. check certificateNumber and certificateLab
		if (
			dto.type === ProductType.GEMSTONE &&
			dto.gemstoneDetails?.certificateNumber &&
			!dto.gemstoneDetails.certificateLab
		) {
			throw new BadRequestException({
				errorCode: PRODUCT_ERROR_CODE.CERTIFICATE_LAB_REQUIRED,
				message: 'certificateLab is required when certificateNumber is provided',
			})
		}
	}

	private normalizeVariants(variants: CreateProductVariantDto[]) {
		const defaultCount = variants.filter((variant) => variant.isDefault).length
		if (defaultCount > 1) {
			throw new BadRequestException({
				errorCode: PRODUCT_ERROR_CODE.MULTIPLE_DEFAULT_VARIANTS,
				message: 'Only one variant can be marked as default',
			})
		}

		return variants.map((variant, index) => ({
			...variant,
			isDefault: defaultCount === 0 ? index === 0 : Boolean(variant.isDefault),
		}))
	}

	private async assertCatalogRefsExist(dto: CreateProductDto) {
		if (dto.type === ProductType.GEMSTONE && dto.gemstoneDetails) {
			const [cuttingStyleExists, shapeExists] = await Promise.all([
				this.productRepository.existsCuttingStyle(dto.gemstoneDetails.cuttingStyleId),
				this.productRepository.existsShape(dto.gemstoneDetails.shapeId),
			])

			if (!cuttingStyleExists) {
				throw new NotFoundException({
					errorCode: PRODUCT_ERROR_CODE.CUTTING_STYLE_NOT_FOUND,
					message: 'Gemstone cutting style not found',
				})
			}
			if (!shapeExists) {
				throw new NotFoundException({
					errorCode: PRODUCT_ERROR_CODE.GEMSTONE_SHAPE_NOT_FOUND,
					message: 'Gemstone shape not found',
				})
			}
		}

		if (dto.type === ProductType.JEWELRY && dto.jewelryDetails) {
			const jewelryType = await this.productRepository.existsJewelryType(
				dto.jewelryDetails.jewelryTypeId,
			)
			if (!jewelryType) {
				throw new NotFoundException({
					errorCode: PRODUCT_ERROR_CODE.JEWELRY_TYPE_NOT_FOUND,
					message: 'Jewelry type not found',
				})
			}
		}
	}

	async findAll(query: QueryProductDto, locale: Locale, status?: ProductStatus) {
		const { limit, page, skip, take } = getPaginationParams(query)
		let cacheKey: string = ''
		const shouldCache = status === ProductStatus.ACTIVE && !query.search

		if (shouldCache) {
			const version = await this.cache.getVersion(PRODUCT_CACHE_KEY.LIST)
			cacheKey = PRODUCT_CACHE_KEY.LIST_BY_PARAMS({
				version,
				locale,
				page,
				limit,
				type: query.type,
			})
			const cached = await this.cache.get(cacheKey)
			if (cached) return cached
		}

		const where: Prisma.ProductWhereInput = {}
		if (status) {
			where.status = status
		}
		if (query.type) {
			where.type = query.type
		}
		const locales = getFallbackLocales(locale)
		if (query.search) {
			where.translations = {
				some: {
					locale: { in: locales },
					name: {
						contains: query.search,
						mode: 'insensitive',
					},
				},
			}
		}

		const [products, productCount] = await this.productRepository.findManyAndCount({
			locales,
			where,
			skip,
			take,
			isAdmin: !shouldCache,
		})

		const items = products.map((product) => {
			const { translations, ...item } = product
			const resolvedTranslation = resolveTranslation(translations, locale)

			return {
				name: resolvedTranslation?.name ?? '',
				description: resolvedTranslation?.description ?? null,
				...item,
				metaTitle: resolvedTranslation?.metaTitle ?? null,
				metaDescription: resolvedTranslation?.metaDescription ?? null,
			}
		})
		const result = createPaginatedResult(items, productCount, page, limit)
		if (cacheKey) {
			await this.cache.set(cacheKey, result, 60_000)
		}
		return result
	}

	async findById(id: string, locale: Locale) {
		const product = await this.productRepository.findByIdForAdmin(id)
		if (!product) {
			throw new NotFoundException({
				errorCode: COMMON_ERROR_CODE.NOT_FOUND,
				message: `Product with ID "${id}" not found`,
			})
		}

		return product
	}

	async findBySlug(slug: string, locale: Locale) {
		return this.cache.getOrSet(
			PRODUCT_CACHE_KEY.BY_SLUG(locale, slug),
			async () => {
				const locales = getFallbackLocales(locale)
				const product = await this.productRepository.findActiveDetailBySlug(slug, locales)
				if (!product) {
					throw new NotFoundException({
						errorCode: COMMON_ERROR_CODE.NOT_FOUND,
						message: `Slug "${slug}" not found`,
					})
				}

				const { translations, ...item } = product
				const resolvedTranslation = resolveTranslation(translations, locale)
				const result = {
					name: resolvedTranslation?.name,
					description: resolvedTranslation?.description,
					...item,
					metaTitle: resolvedTranslation?.metaTitle,
					metaDescription: resolvedTranslation?.metaDescription,
				}
				return result
			},
			5 * 60_000,
		)
	}

	update(id: number, updateProductDto: UpdateProductDto) {
		return `This action updates a #${id} product`
	}

	async remove(id: string) {
		const deleted = await this.productRepository.deleteById(id)

		await this.cache.deleteLocalizedKeys((loc) => PRODUCT_CACHE_KEY.BY_SLUG(loc, deleted.slug))
		await this.cache.bumpVersion(PRODUCT_CACHE_KEY.LIST)

		const imageUrls = [
			...deleted.images,
			...deleted.variants
				.map((variant) => variant.image)
				.filter((img): img is string => Boolean(img)),
		]
		const publicIds = imageUrls
			.map((url) => this.uploadService.extractPublicId(url))
			.filter((id): id is string => Boolean(id))

		if (publicIds.length > 0) {
			const deletedImages = await Promise.allSettled(
				publicIds.map((id) => this.uploadService.deleteImage(id)),
			)
			this.logger.warn(
				`Delete cloudinary image failed: ${deletedImages.filter((image) => image.status === 'rejected')}`,
			)
		}
	}
}
