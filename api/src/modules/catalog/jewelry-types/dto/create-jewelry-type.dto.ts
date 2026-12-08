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

export class CreateJewelryTypeTranslationDto {
	@IsString()
	@IsNotEmpty()
	name: string

	@IsEnum(Locale)
	locale: Locale
}

export class CreateJewelryTypeDto {
	@IsOptional()
	@IsString()
	slug?: string

	@IsArray()
	@ArrayMinSize(1)
	@ValidateNested({ each: true })
	@Type(() => CreateJewelryTypeTranslationDto)
	translations: CreateJewelryTypeTranslationDto[]
}
