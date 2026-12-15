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
import { Trim } from '../../../../common/decorators/trim.decorator.js'

export class CreateGemstoneCuttingStyleTranslationDto {
	@IsEnum(Locale)
	locale: Locale

	@IsString()
	@Trim()
	@IsNotEmpty()
	name: string

	@IsOptional()
	@IsString()
	@Trim()
	description?: string
}

export class CreateGemstoneCuttingStyleDto {
	@IsOptional()
	@IsString()
	@Trim()
	slug?: string

	@IsArray()
	@ArrayMinSize(1)
	@ValidateNested({ each: true })
	@Type(() => CreateGemstoneCuttingStyleTranslationDto)
	translations: CreateGemstoneCuttingStyleTranslationDto[]
}
