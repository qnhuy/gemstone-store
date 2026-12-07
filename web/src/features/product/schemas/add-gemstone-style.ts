import z from 'zod'

export const addGemstoneStyleSchema = z.object({
	nameEn: z.string().trim().min(1, 'English name is required'),
	nameVi: z.string().trim().min(1, 'Vietnamese name is required'),
	descriptionEn: z.string().trim().optional(),
	descriptionVi: z.string().trim().optional(),
})

export const addGemstoneStyleDefault: AddGemstoneStyleInput = {
	nameEn: '',
	nameVi: '',
	descriptionEn: '',
	descriptionVi: '',
}

export type AddGemstoneStyleInput = z.infer<typeof addGemstoneStyleSchema>
