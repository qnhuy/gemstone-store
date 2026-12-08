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

export class CreateGemstoneCuttingStyleTranslationDto {
	@IsEnum(Locale)
	locale: Locale

	@IsString()
	@IsNotEmpty()
	name: string

	@IsOptional()
	@IsString()
	description?: string
}

export class CreateGemstoneCuttingStyleDto {
	@IsOptional()
	@IsString()
	slug?: string

	@IsArray()
	@ArrayMinSize(1)
	@ValidateNested({ each: true })
	@Type(() => CreateGemstoneCuttingStyleTranslationDto)
	translations: CreateGemstoneCuttingStyleTranslationDto[]
}
