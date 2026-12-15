import { Injectable } from '@nestjs/common'
import { PrismaService } from '../../common/prisma/prisma.service.js'
import { Locale, Prisma, ProductStatus } from '../../../generated/prisma/client.js'

@Injectable()
export class ProductsRepository {
	constructor(private readonly prisma: PrismaService) {}

	async existsBySlug(slug: string): Promise<boolean> {
		const found = await this.prisma.product.findUnique({
			where: { slug },
			select: { id: true },
		})
		return Boolean(found)
	}

	async existsCuttingStyle(id: string): Promise<boolean> {
		const found = await this.prisma.gemstoneCuttingStyle.findUnique({
			where: { id },
			select: { id: true },
		})
		return Boolean(found)
	}

	async existsShape(id: string): Promise<boolean> {
		const found = await this.prisma.gemstoneShape.findUnique({
			where: { id },
			select: { id: true },
		})
		return Boolean(found)
	}

	async existsJewelryType(id: string): Promise<boolean> {
		const found = await this.prisma.jewelryType.findUnique({
			where: { id },
			select: { id: true },
		})
		return Boolean(found)
	}

	async create(data: Prisma.ProductCreateInput) {
		return await this.prisma.product.create({
			data,
			include: {
				translations: true,
				variants: true,
				gemstoneDetails: true,
				jewelryDetails: true,
			},
		})
	}

	async findByIdForAdmin(id: string) {
		return await this.prisma.product.findUnique({
			where: { id },
			include: {
				translations: true,
				variants: true,
				gemstoneDetails: true,
				jewelryDetails: true,
			},
		})
	}

	async findManyAndCount(params: {
		where: Prisma.ProductWhereInput
		skip: number
		take: number
		locales: Locale[]
		isAdmin: boolean
	}) {
		const { where, skip, take, locales, isAdmin } = params

		return await Promise.all([
			this.prisma.product.findMany({
				where,
				skip,
				take,
				orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
				omit: {
					status: !isAdmin,
					createdAt: !isAdmin,
					updatedAt: !isAdmin,
				},
				include: {
					translations: {
						where: { locale: { in: locales } },
						select: {
							locale: true,
							name: true,
							description: true,
							metaTitle: true,
							metaDescription: true,
						},
					},
					variants: {
						orderBy: [{ isDefault: 'desc' }],
						take: 1,
						select: {
							id: true,
							price: true,
							currency: true,
							stock: true,
							image: true,
							sku: isAdmin,
						},
					},
				},
			}),
			this.prisma.product.count({ where }),
		])
	}

	async findActiveDetailBySlug(slug: string, locales: Locale[]) {
		const localeFilter = { locale: { in: locales } }

		return await this.prisma.product.findFirst({
			where: { slug, status: ProductStatus.ACTIVE },
			omit: { status: true, createdAt: true, updatedAt: true },
			include: {
				translations: {
					where: localeFilter,
					select: {
						locale: true,
						name: true,
						description: true,
						metaTitle: true,
						metaDescription: true,
					},
				},
				variants: {
					orderBy: [{ isDefault: 'desc' as const }],
					select: {
						id: true,
						isDefault: true,
						price: true,
						currency: true,
						stock: true,
						image: true,
						sku: true,
					},
				},
				gemstoneDetails: {
					omit: { productId: true },
					include: {
						cuttingStyle: {
							select: {
								id: true,
								slug: true,
								translations: {
									where: localeFilter,
									select: { locale: true, name: true, description: true },
								},
							},
						},
						shape: {
							select: {
								id: true,
								slug: true,
								illustrationImageUrl: true,
								translations: {
									where: localeFilter,
									select: { locale: true, name: true, description: true },
								},
							},
						},
					},
				},
				jewelryDetails: {
					omit: { productId: true },
					include: {
						jewelryType: {
							select: {
								id: true,
								slug: true,
								translations: {
									where: localeFilter,
									select: { locale: true, name: true },
								},
							},
						},
					},
				},
			},
		})
	}

	async deleteById(id: string) {
		return await this.prisma.product.delete({
			where: { id },
			select: {
				id: true,
				slug: true,
				images: true,
				variants: {
					select: { image: true },
				},
			},
		})
	}
}
