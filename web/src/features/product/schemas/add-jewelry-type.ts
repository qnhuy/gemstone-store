import z from 'zod'

export const addJewelryTypeSchema = z.object({
	nameEn: z.string().trim().min(1, 'English name is required'),
	nameVi: z.string().trim().min(1, 'Vietnamese name is required'),
})

export const addJewelryTypeDefault: AddJewelryTypeInput = {
	nameEn: '',
	nameVi: '',
}

export type AddJewelryTypeInput = z.infer<typeof addJewelryTypeSchema>
