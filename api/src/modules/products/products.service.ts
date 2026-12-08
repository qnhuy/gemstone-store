import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common'
import {
	CreateProductDto,
	CreateProductTranslationDto,
	CreateProductVariantDto,
} from './dto/create-product.dto.js'
import { UpdateProductDto } from './dto/update-product.dto.js'
import { PrismaService } from '../../common/prisma/prisma.service.js'
import { ProductType } from '../../../generated/prisma/enums.js'
import { PRODUCT_ERROR_CODE } from './constants/error-codes.js'
import { resolveUniqueSlug } from '../../common/utils/slug.js'
import { COMMON_ERROR_CODE } from '../../common/constants/error-codes.js'
import { Prisma } from '../../../generated/prisma/client.js'
import { findEnTranslation, validateTranslationLocals } from '../../common/utils/translation.js'

@Injectable()
export class ProductsService {
	constructor(private readonly prisma: PrismaService) {}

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

		return await this.prisma.product.create({
			data,
			include: {
				translations: true,
				variants: true,
				gemstoneDetails: true,
				jewelryDetails: true,
			},
		})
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
