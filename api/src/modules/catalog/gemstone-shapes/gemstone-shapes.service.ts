import { ConflictException, Injectable } from '@nestjs/common'
import {
	CreateGemstoneShapeDto,
	CreateGemstoneShapeTranslationDto,
} from './dto/create-gemstone-shape.dto.js'
import { UpdateGemstoneShapeDto } from './dto/update-gemstone-shape.dto.js'
import { PrismaService } from '../../../common/prisma/prisma.service.js'
import { COMMON_ERROR_CODE } from '../../../common/constants/error-codes.js'
import { resolveUniqueSlug } from '../../../common/utils/slug.js'
import { findEnTranslation, validateTranslationLocals } from '../../../common/utils/translation.js'

@Injectable()
export class GemstoneShapesService {
	constructor(private readonly prisma: PrismaService) {}

	async create(dto: CreateGemstoneShapeDto) {
		validateTranslationLocals(dto.translations)
		await this.validateTranslationName(dto)
		const enTranslation = findEnTranslation<CreateGemstoneShapeTranslationDto>(dto.translations)
		const slug = await resolveUniqueSlug({
			customSlug: dto.slug,
			fallbackName: enTranslation.name,
			exists: async (slug) =>
				Boolean(
					await this.prisma.gemstoneShape.findUnique({
						where: { slug },
						select: { id: true },
					}),
				),
		})

		return await this.prisma.gemstoneShape.create({
			data: {
				slug,
				gemstoneShapeTranslations: {
					create: dto.translations.map((item) => ({
						locale: item.locale,
						name: item.name.trim(),
						description: item.description?.trim(),
					})),
				},
				illustrationImageUrl: dto.illustrationImageUrl,
			},
			include: {
				gemstoneShapeTranslations: true,
			},
		})
	}

	private async validateTranslationName(dto: CreateGemstoneShapeDto) {
		const existing = await this.prisma.gemstoneShapeTranslation.findFirst({
			where: {
				OR: dto.translations.map((item) => ({
					locale: item.locale,
					name: {
						equals: item.name,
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
				message: `Gemstone shape "${existing.name}" (${existing.locale}) already exists`,
			})
		}
	}

	findAll() {
		return `This action returns all gemstoneShapes`
	}

	findOne(id: number) {
		return `This action returns a #${id} gemstoneShape`
	}

	update(id: number, updateGemstoneShapeDto: UpdateGemstoneShapeDto) {
		return `This action updates a #${id} gemstoneShape`
	}

	remove(id: number) {
		return `This action removes a #${id} gemstoneShape`
	}
}
