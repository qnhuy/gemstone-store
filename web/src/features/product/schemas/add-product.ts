import z from 'zod'

const baseProductSchema = z.object({
	nameEn: z.string().trim().min(1, 'English name is required'),
	nameVi: z.string().trim().min(1, 'Vietnamese name is required'),
	descriptionEn: z.string().trim().optional(),
	descriptionVi: z.string().trim().optional(),
	tier: z.enum(['normal', 'high']),
	weight: z.number('Weight is required').positive('Weight must be greater than 0'),
	origin: z.string().trim().optional(),
	priceOnRequest: z.boolean(),
	images: z
		.array(z.instanceof(File))
		.min(1, 'Please upload at least 1 image')
		.max(10, 'Maximum 10 images allowed'),
	metaTitle: z.string().trim().optional(),
	metaDescription: z.string().trim().optional(),
})

const baseVariantSchema = z.object({
	price: z.number('Price is required').positive('Price must be greater than 0').optional(),
	sku: z.string().trim().optional(),
	stock: z
		.number('Stock is required')
		.int('Stock must be an integer')
		.min(0, 'Stock cannot be negative'),
	image: z.instanceof(File).optional(),
})

export const gemstoneVariantSchema = baseVariantSchema.extend({
	gemstoneType: z.string().trim().min(1, 'Gemstone type is required'),
	shape: z.string().trim().min(1, 'Shape is required'),
	caratWeight: z.number('Carat weight is required').positive('Carat weight must be greater than 0'),
	colorGrade: z.string().trim().optional(),
	treatment: z.string().trim().optional(),
	certificateLab: z.string().trim().optional(),
	certificateNumber: z.string().trim().optional(),
})

export const jewelryVariantSchema = baseVariantSchema.extend({
	jewelryType: z.enum(['necklace', 'bracelet', 'ring']),
	size: z.number('Size is required').positive('Size must be greater than 0'),
	chainLengthMm: z
		.number('Length must be a number')
		.positive('Length must be greater than 0')
		.optional(),
	metalType: z.string().trim().min(1, 'Metal type is required'),
	claspType: z.string().trim().optional(),
})

export const addProductSchema = z
	.discriminatedUnion('type', [
		baseProductSchema.extend({
			type: z.literal('gemstone'),
			variants: z.array(gemstoneVariantSchema).min(1, 'At least 1 variant is required'),
		}),
		baseProductSchema.extend({
			type: z.literal('jewelry'),
			variants: z.array(jewelryVariantSchema).min(1, 'At least 1 variant is required'),
		}),
	])
	.superRefine((data, ctx) => {
		if (!data.priceOnRequest) {
			data.variants.forEach((variant, index) => {
				if (variant.price == null) {
					ctx.addIssue({
						code: 'custom',
						path: ['variants', index, 'price'],
						message: 'Price is required when "Contact for more" is unchecked',
					})
				}
			})
		}

		const seenSkus = new Set<string>()
		data.variants.forEach((variant, index) => {
			if (!variant.sku) return
			if (seenSkus.has(variant.sku)) {
				ctx.addIssue({
					code: 'custom',
					path: ['variants', index, 'sku'],
					message: 'Duplicate SKU',
				})
			}
			seenSkus.add(variant.sku)
		})

		if (data.type === 'gemstone') {
			data.variants.forEach((variant, index) => {
				if (variant.certificateNumber && !variant.certificateLab) {
					ctx.addIssue({
						code: 'custom',
						path: ['variants', index, 'certificateLab'],
						message: 'Certificate lab is required when certificate number is provided',
					})
				}
			})
		}
	})

export type AddProductInput = z.infer<typeof addProductSchema>
export type GemstoneVariantInput = z.infer<typeof gemstoneVariantSchema>
export type JewelryVariantInput = z.infer<typeof jewelryVariantSchema>

export const defaultGemstoneVariant: GemstoneVariantInput = {
	price: undefined,
	sku: '',
	stock: 0,
	image: undefined,
	gemstoneType: '',
	shape: '',
	caratWeight: 0,
	colorGrade: '',
	treatment: '',
	certificateLab: '',
	certificateNumber: '',
}

export const defaultJewelryVariant: JewelryVariantInput = {
	price: undefined,
	sku: '',
	stock: 0,
	image: undefined,
	jewelryType: 'necklace',
	size: 0,
	chainLengthMm: undefined,
	metalType: '',
	claspType: '',
}

export const defaultCreateProductValues: AddProductInput = {
	nameEn: '',
	nameVi: '',
	descriptionEn: '',
	descriptionVi: '',
	type: 'gemstone',
	tier: 'normal',
	weight: 0,
	origin: undefined,
	priceOnRequest: false,
	images: [],
	variants: [{ ...defaultGemstoneVariant }],
	metaTitle: '',
	metaDescription: '',
}
