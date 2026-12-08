import { BadRequestException, ConflictException, Injectable } from '@nestjs/common'
import { CreateGemstoneCuttingStyleDto } from './dto/create-gemstone-cutting-style.dto.js'
import { UpdateGemstoneCuttingStyleDto } from './dto/update-gemstone-cutting-style.dto.js'
import { PrismaService } from '../../../common/prisma/prisma.service.js'
import { Locale } from '../../../../generated/prisma/enums.js'
import { GEMSTONE_CUTTING_STYLE_ERROR_CODE } from './constants/error-codes.js'
import { COMMON_ERROR_CODE } from '../../../common/constants/error-codes.js'
import { createSlug } from '../../../common/utils/slug.js'
import { PrismaClientKnownRequestError } from '@prisma/client/runtime/client'

@Injectable()
export class GemstoneCuttingStylesService {
	constructor(private readonly prisma: PrismaService) {}

	async create(dto: CreateGemstoneCuttingStyleDto) {
		await this.validateNameDuplication(dto)
		this.validateLocales(dto)
		const slug = await this.resolveSlug(dto)

		try {
			return await this.prisma.gemstoneCuttingStyle.create({
				data: {
					slug,
					gemstoneCuttingStyleTranslations: {
						create: dto.translations.map((item) => ({
							locale: item.locale,
							name: item.name.trim(),
							description: item.description?.trim(),
						})),
					},
				},
				include: {
					gemstoneCuttingStyleTranslations: true,
				},
			})
		} catch (error) {
			if (error instanceof PrismaClientKnownRequestError && error.code === 'P2002') {
				throw new ConflictException({
					errorCode: COMMON_ERROR_CODE.DUPLICATE_VALUE,
					message: 'Cutting style slug or name already exists',
				})
			}
			throw error
		}
	}

	private async validateNameDuplication(dto: CreateGemstoneCuttingStyleDto) {
		const existing = await this.prisma.gemstoneCuttingStyleTranslation.findFirst({
			where: {
				OR: dto.translations.map((item) => ({
					locale: item.locale,
					name: {
						equals: item.name.trim(),
						mode: 'insensitive',
					},
				})),
			},
			select: {
				locale: true,
				name: true,
			},
		})
		if (existing) {
			throw new ConflictException({
				errorCode: COMMON_ERROR_CODE.NAME_ALREADY_EXISTS,
				message: `Cutting style name "${existing.name}" (${existing.locale}) already exists`,
			})
		}
	}

	private validateLocales(dto: CreateGemstoneCuttingStyleDto) {
		const locales = new Set<Locale>()
		for (const item of dto.translations) {
			if (locales.has(item.locale)) {
				throw new BadRequestException({
					errorCode: GEMSTONE_CUTTING_STYLE_ERROR_CODE.DUPLICATE_LOCALE,
					message: `Locale "${item.locale}" is duplicated`,
				})
			}
			locales.add(item.locale)
		}
		if (!locales.has(Locale.en)) {
			throw new BadRequestException({
				errorCode: COMMON_ERROR_CODE.MISSING_ENGLISH_TRANSLATION,
				message: 'English translation (en) is required',
			})
		}
	}

	private async resolveSlug(dto: CreateGemstoneCuttingStyleDto): Promise<string> {
		const enTranslation = dto.translations.find((item) => item.locale === Locale.en)!
		const rawSlug = dto.slug ?? enTranslation.name
		const slug = createSlug(rawSlug)

		if (!slug) {
			throw new BadRequestException({
				errorCode: COMMON_ERROR_CODE.INVALID_SLUG,
				message: 'Invalid slug',
			})
		}

		const existing = await this.prisma.gemstoneCuttingStyle.findUnique({
			where: { slug },
			select: { id: true },
		})
		if (existing) {
			throw new ConflictException({
				errorCode: COMMON_ERROR_CODE.SLUG_ALREADY_EXISTS,
				message: `Slug ${slug} already exists`,
			})
		}
		return slug
	}

	findAll() {
		return `This action returns all gemstoneCuttingStyles`
	}

	findOne(id: number) {
		return `This action returns a #${id} gemstoneCuttingStyle`
	}

	update(id: number, updateGemstoneCuttingStyleDto: UpdateGemstoneCuttingStyleDto) {
		return `This action updates a #${id} gemstoneCuttingStyle`
	}

	remove(id: number) {
		return `This action removes a #${id} gemstoneCuttingStyle`
	}
}
