import {
	ArrayMinSize,
	IsArray,
	IsEnum,
	IsNotEmpty,
	IsOptional,
	IsString,
	ValidateNested,
} from 'class-validator'
import { Locale } from '../../../../../generated/prisma/enums.js'
import { Type } from 'class-transformer'

export class CreateGemstoneShapeTranslationDto {
	@IsString()
	@IsNotEmpty()
	name: string

	@IsOptional()
	@IsString()
	description?: string

	@IsEnum(Locale)
	locale: Locale
}

export class CreateGemstoneShapeDto {
	@IsOptional()
	@IsString()
	slug?: string

	@IsOptional()
	@IsString()
	illustrationImageUrl?: string

	@IsArray()
	@ArrayMinSize(1)
	@ValidateNested({ each: true })
	@Type(() => CreateGemstoneShapeTranslationDto)
	translations: CreateGemstoneShapeTranslationDto[]
}
