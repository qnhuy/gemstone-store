import {
	ArrayMaxSize,
	ArrayMinSize,
	IsArray,
	IsBoolean,
	IsDefined,
	IsEnum,
	IsInt,
	IsNotEmpty,
	IsNumber,
	IsOptional,
	IsPositive,
	IsString,
	IsUUID,
	Min,
	ValidateIf,
	ValidateNested,
} from 'class-validator'
import {
	Locale,
	ProductStatus,
	ProductTier,
	ProductType,
} from '../../../../generated/prisma/enums.js'
import { Type } from 'class-transformer'
import { Trim } from '../../../common/decorators/trim.decorator.js'

export class CreateProductTranslationDto {
	@IsEnum(Locale)
	locale: Locale

	@IsString({ message: 'Product name must be a string' })
	@IsNotEmpty()
	name: string

	@IsOptional()
	@IsString()
	@Trim()
	description?: string

	@IsOptional()
	@IsString()
	@Trim()
	origin?: string

	@IsOptional()
	@IsString()
	@Trim()
	metaTitle?: string

	@IsOptional()
	@IsString()
	@Trim()
	metaDescription?: string
}

export class CreateProductVariantDto {
	@IsOptional()
	@IsBoolean()
	isDefault?: boolean

	@IsOptional()
	@IsNumber()
	@Min(0)
	price?: number

	@IsOptional()
	@IsString()
	@Trim()
	currency?: string

	@IsOptional()
	@IsString()
	@Trim()
	sku?: string

	@IsOptional()
	@IsInt()
	@Min(0)
	stock?: number

	@IsOptional()
	@IsString()
	@Trim()
	image?: string
}

export class CreateGemstoneDetailDto {
	@IsUUID()
	cuttingStyleId: string

	@IsUUID()
	shapeId: string

	@IsNumber()
	@IsPositive()
	caratWeight: number

	@IsOptional()
	@IsString()
	@Trim()
	colorGrade?: string

	@IsOptional()
	@IsString()
	@Trim()
	treatment?: string

	@IsOptional()
	@IsString()
	@Trim()
	certificateLab?: string

	@IsOptional()
	@IsString()
	@Trim()
	certificateNumber?: string
}

export class CreateJewelryDetailDto {
	@IsUUID()
	jewelryTypeId: string

	@IsNumber()
	@IsPositive()
	size: number

	@IsOptional()
	@IsNumber()
	@IsPositive()
	chainLengthMm?: number

	@IsString()
	@Trim()
	@IsNotEmpty()
	metalType: string

	@IsOptional()
	@IsString()
	@Trim()
	claspType?: string
}

export class CreateProductDto {
	@IsOptional()
	@IsString()
	@Trim()
	slug?: string

	@IsNumber()
	@IsPositive()
	weight: number

	@IsBoolean()
	priceOnRequest: boolean

	@IsEnum(ProductType)
	type: ProductType

	@IsOptional()
	@IsEnum(ProductStatus)
	status: ProductStatus

	@IsEnum(ProductTier)
	tier: ProductTier

	@IsString()
	@Trim()
	@IsOptional()
	origin?: string

	@IsArray()
	@ArrayMinSize(1)
	@ArrayMaxSize(10)
	@IsString({ each: true })
	images: string[]

	@IsArray()
	@ArrayMinSize(1)
	@ValidateNested({ each: true })
	@Type(() => CreateProductTranslationDto)
	translations: CreateProductTranslationDto[]

	@IsArray()
	@ArrayMinSize(1)
	@ValidateNested({ each: true })
	@Type(() => CreateProductVariantDto)
	variants: CreateProductVariantDto[]

	@ValidateIf((o: CreateProductDto) => o.type === ProductType.GEMSTONE)
	@IsDefined()
	@ValidateNested()
	@Type(() => CreateGemstoneDetailDto)
	gemstoneDetails?: CreateGemstoneDetailDto

	@ValidateIf((o: CreateProductDto) => o.type === ProductType.JEWELRY)
	@IsDefined()
	@ValidateNested()
	@Type(() => CreateJewelryDetailDto)
	jewelryDetails?: CreateJewelryDetailDto
}
