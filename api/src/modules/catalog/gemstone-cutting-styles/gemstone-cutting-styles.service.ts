import { ConflictException, Injectable } from '@nestjs/common'
import {
	CreateGemstoneCuttingStyleDto,
	CreateGemstoneCuttingStyleTranslationDto,
} from './dto/create-gemstone-cutting-style.dto.js'
import { UpdateGemstoneCuttingStyleDto } from './dto/update-gemstone-cutting-style.dto.js'
import { PrismaService } from '../../../common/prisma/prisma.service.js'
import { COMMON_ERROR_CODE } from '../../../common/constants/error-codes.js'
import { resolveUniqueSlug } from '../../../common/utils/slug.js'
import { findEnTranslation, validateTranslationLocals } from '../../../common/utils/translation.js'

@Injectable()
export class GemstoneCuttingStylesService {
	constructor(private readonly prisma: PrismaService) {}

	async create(dto: CreateGemstoneCuttingStyleDto) {
		validateTranslationLocals(dto.translations)
		await this.validateTranslationName(dto)

		const enTranslation = findEnTranslation<CreateGemstoneCuttingStyleTranslationDto>(
			dto.translations,
		)
		const resolvedSlug = await resolveUniqueSlug({
			customSlug: dto.slug,
			fallbackName: enTranslation.name,
			exists: async (slug) =>
				Boolean(
					await this.prisma.gemstoneCuttingStyle.findUnique({
						where: { slug },
						select: { id: true },
					}),
				),
		})

		return await this.prisma.gemstoneCuttingStyle.create({
			data: {
				slug: resolvedSlug,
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
	}

	private async validateTranslationName(dto: CreateGemstoneCuttingStyleDto) {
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
