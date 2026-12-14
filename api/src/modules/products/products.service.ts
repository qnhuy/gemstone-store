import { BadRequestException, Inject, Injectable, NotFoundException } from '@nestjs/common'
import {
	CreateProductDto,
	CreateProductTranslationDto,
	CreateProductVariantDto,
} from './dto/create-product.dto.js'
import { UpdateProductDto } from './dto/update-product.dto.js'
import { PrismaService } from '../../common/prisma/prisma.service.js'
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
import { Cache, CACHE_MANAGER } from '@nestjs/cache-manager'

@Injectable()
export class ProductsService {
	constructor(
		private readonly prisma: PrismaService,
		private readonly uploadService: UploadService,
		@Inject(CACHE_MANAGER) private readonly cacheManager: Cache,
	) {}

	async create(dto: CreateProductDto) {
		validateTranslationLocals(dto.translations)

		const enTranslation = findEnTranslation<CreateProductTranslationDto>(dto.translations)
		const resolvedSlug = await resolveUniqueSlug({
			customSlug: dto.slug,
			fallbackName: enTranslation.name,
			exists: async (slug) =>
				Boolean(
					await this.prisma.product.findUnique({
						where: { slug },
						select: { id: true },
					}),
				),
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

		const newProduct = await this.prisma.product.create({
			data,
			include: {
				translations: true,
				variants: true,
				gemstoneDetails: true,
				jewelryDetails: true,
			},
		})

		await this.invalidateProductCache()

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
			const [cuttingStyle, shape] = await Promise.all([
				this.prisma.gemstoneCuttingStyle.findUnique({
					where: { id: dto.gemstoneDetails.cuttingStyleId },
					select: { id: true },
				}),
				this.prisma.gemstoneShape.findUnique({
					where: { id: dto.gemstoneDetails.shapeId },
					select: { id: true },
				}),
			])

			if (!cuttingStyle) {
				throw new NotFoundException({
					errorCode: PRODUCT_ERROR_CODE.CUTTING_STYLE_NOT_FOUND,
					message: 'Gemstone cutting style not found',
				})
			}
			if (!shape) {
				throw new NotFoundException({
					errorCode: PRODUCT_ERROR_CODE.GEMSTONE_SHAPE_NOT_FOUND,
					message: 'Gemstone shape not found',
				})
			}
		}

		if (dto.type === ProductType.JEWELRY && dto.jewelryDetails) {
			const jewelryType = await this.prisma.jewelryType.findUnique({
				where: { id: dto.jewelryDetails.jewelryTypeId },
				select: { id: true },
			})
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
			const version = await this.getProductListVersion()
			cacheKey = `products:list:v${version}:${locale}:page${query.page}:limit${query.limit}:type${query.type ?? 'all'}`
			const cached = await this.cacheManager.get(cacheKey)
			if (cached) {
				return cached
			}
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

		const [products, productCount] = await Promise.all([
			this.prisma.product.findMany({
				where,
				skip,
				take,
				orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
				include: {
					translations: {
						where: {
							locale: { in: locales },
						},
						select: {
							locale: true,
							name: true,
							description: true,
							metaTitle: true,
							metaDescription: true,
						},
					},
				},
			}),
			this.prisma.product.count({ where }),
		])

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
			await this.cacheManager.set(cacheKey, result, 60_000)
		}
		return result
	}

	async findById(id: string, locale: Locale) {
		const locales = getFallbackLocales(locale)

		const product = await this.prisma.product.findFirst({
			where: { id },
			include: {
				translations: {
					where: {
						locale: { in: locales },
					},
				},
			},
		})
		if (!product) {
			throw new NotFoundException({
				errorCode: COMMON_ERROR_CODE.NOT_FOUND,
				message: `Product with ID "${id}" not found`,
			})
		}

		const { translations, ...item } = product
		const resolvedTranslation = resolveTranslation(translations, locale)
		return {
			name: resolvedTranslation?.name,
			description: resolvedTranslation?.description,
			...item,
			metaTitle: resolvedTranslation?.metaTitle,
			metaDescription: resolvedTranslation?.metaDescription,
		}
	}

	async findBySlug(slug: string, locale: Locale, isAdmin: boolean = false) {
		const cacheKey = `products:slug:${locale}:${slug}`
		const where: Prisma.ProductWhereInput = { slug }

		if (!isAdmin) {
			const cached = await this.cacheManager.get(cacheKey)
			if (cached) return cached
			where.status = ProductStatus.ACTIVE
		}

		const locales = getFallbackLocales(locale)
		const product = await this.prisma.product.findFirst({
			where,
			include: {
				translations: {
					where: {
						locale: { in: locales },
					},
				},
			},
		})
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

		if (!isAdmin) {
			await this.cacheManager.set(cacheKey, result)
		}
		return result
	}

	update(id: number, updateProductDto: UpdateProductDto) {
		return `This action updates a #${id} product`
	}

	async remove(id: string) {
		const deleted = await this.prisma.product.delete({
			where: { id },
			select: {
				id: true,
				slug: true,
				images: true,
				variants: {
					select: { image: true },
				},
			},
		})
		await this.invalidateProductCache(deleted.slug)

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
			await Promise.allSettled(publicIds.map((id) => this.uploadService.deleteImage(id)))
		}
	}

	private async getProductListVersion(): Promise<number> {
		const version = await this.cacheManager.get<number>('product:list:version')
		return version ?? 1
	}

	private async invalidateProductCache(slug?: string) {
		const currentVersion = await this.getProductListVersion()
		await this.cacheManager.set('products:list:version', currentVersion + 1, 0)

		if (slug) {
			await Promise.all(
				Object.values(Locale).map((locale) =>
					this.cacheManager.del(`products:slug:${locale}:${slug}`),
				),
			)
		}
	}
}
