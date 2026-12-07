import z from 'zod'

export const addGemstoneShapeSchema = z.object({
	nameEn: z.string().trim().min(1, 'English name is required'),
	nameVi: z.string().trim().min(1, 'Vietnamese name is required'),
	descriptionEn: z.string().trim().optional(),
	descriptionVi: z.string().trim().optional(),
	illustrationImage: z.instanceof(File).optional(),
})

export const addGemstoneShapeDefault: AddGemstoneShapeInput = {
	nameEn: '',
	nameVi: '',
	descriptionEn: '',
	descriptionVi: '',
	illustrationImage: undefined,
}

export type AddGemstoneShapeInput = z.infer<typeof addGemstoneShapeSchema>
