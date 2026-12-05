import { TranslateFn } from '@/common/types'
import z from 'zod'

export function createLoginSchema(t?: TranslateFn) {
	return z.object({
		email: z.email(t?.('validation.invalidEmail')),
		password: z
			.string()
			.trim()
			.min(6, t?.('validation.passwordMin', { number: 6 })),
	})
}

export const loginSchema = createLoginSchema()
export type LoginSchema = z.infer<typeof loginSchema>
