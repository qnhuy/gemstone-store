import {
	BadRequestException,
	ConflictException,
	Injectable,
	NotFoundException,
} from '@nestjs/common'
import { CreateProductDto, CreateProductVariantDto } from './dto/create-product.dto.js'
import { UpdateProductDto } from './dto/update-product.dto.js'
import { PrismaService } from '../../common/prisma/prisma.service.js'
import { Locale, ProductType } from '../../../generated/prisma/enums.js'
import { PRODUCT_ERROR_CODE } from './constants/error-codes.js'
import { createSlug } from '../../common/utils/slug.js'
import { COMMON_ERROR_CODE } from '../../common/constants/error-codes.js'
import { Prisma } from '../../../generated/prisma/browser.js'
import { PrismaClientKnownRequestError } from '@prisma/client/runtime/client'

@Injectable()
export class ProductsService {
	constructor(private readonly prisma: PrismaService) {}

	async create(dto: CreateProductDto) {
		this.validataBusinessRules(dto)
		const normalizedVariants = this.normalizeVariants(dto.variants)
		const slug = await this.resolveSlug(dto)
		await this.assertCatalogRefsExist(dto)

		const data: Prisma.ProductCreateInput = {
			slug,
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

		try {
			return await this.prisma.product.create({
				data,
				include: {
					translations: true,
					variants: true,
					gemstoneDetails: true,
					jewelryDetails: true,
				},
			})
		} catch (error) {
			if (error instanceof PrismaClientKnownRequestError && error.code === 'P2002') {
				throw new ConflictException({
					errorCode: COMMON_ERROR_CODE.DUPLICATE_VALUE,
					message: 'A unique field (slug, name, SKU, or certificate number) already exists',
				})
			}
			throw error
		}
	}

	private validataBusinessRules(dto: CreateProductDto) {
		// 1. check locale
		const locales = new Set<Locale>()
		for (const item of dto.translations) {
			if (locales.has(item.locale)) {
				throw new BadRequestException({
					errorCode: PRODUCT_ERROR_CODE.DUPLICATE_LOCALE,
					message: `Duplicate translation local: ${item.locale}`,
				})
			}

			locales.add(item.locale)

			if (!locales.has(Locale.en)) {
				throw new BadRequestException({
					errorCode: PRODUCT_ERROR_CODE.MISSING_ENGLISH_TRANSLATION,
					message: 'English translation (en) is required',
				})
			}
		}

		// 2. check sku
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
						errorCode: PRODUCT_ERROR_CODE.DUPLICATE_SKU,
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

	private async resolveSlug(dto: CreateProductDto): Promise<string> {
		if (dto.slug) {
			const customSlug = createSlug(dto.slug)
			if (!customSlug) {
				throw new BadRequestException({
					erorrCode: COMMON_ERROR_CODE.INVALID_SLUG,
					message: 'Slug is invalid',
				})
			}

			const existing = await this.prisma.product.findUnique({
				where: { slug: customSlug },
				select: { id: true },
			})
			if (existing) {
				throw new ConflictException({
					errorCode: COMMON_ERROR_CODE.SLUG_ALREADY_EXISTS,
					message: `Slug "${customSlug}" already exists`,
				})
			}

			return customSlug
		}

		const enTranslation = dto.translations.find((t) => t.locale === Locale.en)!
		const baseSlug = createSlug(enTranslation.name)
		let candidate = baseSlug
		let suffix = 2
		while (
			await this.prisma.product.findUnique({
				where: { slug: candidate },
				select: { id: true },
			})
		) {
			candidate = `${baseSlug}-${suffix}`
			suffix += 1
		}

		return candidate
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
					errorCode: 'GEMSTONE_SHAPE_NOT_FOUND',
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

	findAll() {
		return `This action returns all products`
	}

	findOne(id: number) {
		return `This action returns a #${id} product`
	}

	update(id: number, updateProductDto: UpdateProductDto) {
		return `This action updates a #${id} product`
	}

	remove(id: number) {
		return `This action removes a #${id} product`
	}
}
