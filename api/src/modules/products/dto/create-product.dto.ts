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

export class CreateProductTranslationDto {
	@IsEnum(Locale)
	locale: Locale

	@IsString({ message: 'Product name must be a string' })
	@IsNotEmpty()
	name: string

	@IsOptional()
	@IsString()
	description?: string

	@IsOptional()
	@IsString()
	origin?: string

	@IsOptional()
	@IsString()
	metaTitle?: string

	@IsOptional()
	@IsString()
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
	currency?: string

	@IsOptional()
	@IsString()
	sku?: string

	@IsOptional()
	@IsInt()
	@Min(0)
	stock?: number

	@IsOptional()
	@IsString()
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
	colorGrade?: string

	@IsOptional()
	@IsString()
	treatment?: string

	@IsOptional()
	@IsString()
	certificateLab?: string

	@IsOptional()
	@IsString()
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
	@IsNotEmpty()
	metalType: string

	@IsOptional()
	@IsString()
	claspType?: string
}

export class CreateProductDto {
	@IsOptional()
	@IsString()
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
