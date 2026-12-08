import { ConflictException, Injectable } from '@nestjs/common'
import {
	CreateJewelryTypeDto,
	CreateJewelryTypeTranslationDto,
} from './dto/create-jewelry-type.dto.js'
import { UpdateJewelryTypeDto } from './dto/update-jewelry-type.dto.js'
import { COMMON_ERROR_CODE } from '../../../common/constants/error-codes.js'
import { PrismaService } from '../../../common/prisma/prisma.service.js'
import { resolveUniqueSlug } from '../../../common/utils/slug.js'
import { findEnTranslation, validateTranslationLocals } from '../../../common/utils/translation.js'

@Injectable()
export class JewelryTypesService {
	constructor(private readonly prisma: PrismaService) {}

	async create(dto: CreateJewelryTypeDto) {
		validateTranslationLocals(dto.translations)

		const enTranslation = findEnTranslation<CreateJewelryTypeTranslationDto>(dto.translations)
		const resolvedSlug = await resolveUniqueSlug({
			customSlug: dto.slug,
			fallbackName: enTranslation.name,
			exists: async (slug) =>
				Boolean(
					await this.prisma.jewelryType.findUnique({
						where: { slug },
						select: { id: true },
					}),
				),
		})
		await this.validateTranslationName(dto)

		return await this.prisma.jewelryType.create({
			data: {
				slug: resolvedSlug,
				jewelryTypeTranslations: {
					create: dto.translations.map((item) => ({
						locale: item.locale,
						name: item.name.trim(),
					})),
				},
			},
			include: { jewelryTypeTranslations: true },
		})
	}

	private async validateTranslationName(dto: CreateJewelryTypeDto) {
		const existing = await this.prisma.jewelryTypeTranslation.findFirst({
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
				message: `Jewelry type "${existing.name}" (${existing.locale}) already exists`,
			})
		}
	}

	findAll() {
		return `This action returns all jewelryTypes`
	}

	findOne(id: number) {
		return `This action returns a #${id} jewelryType`
	}

	update(id: number, updateJewelryTypeDto: UpdateJewelryTypeDto) {
		return `This action updates a #${id} jewelryType`
	}

	remove(id: number) {
		return `This action removes a #${id} jewelryType`
	}
}
