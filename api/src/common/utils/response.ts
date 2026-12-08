import { PrismaClientKnownRequestError } from '@prisma/client/runtime/client'

export function normalizeResponseMessage(
	input: unknown,
	fallback: string[] | string | null = null,
): string[] | null {
	if (input === null) return null
	if (typeof input === 'string') return [input]
	if (Array.isArray(input)) {
		const list = input.filter((item): item is string => typeof item === 'string')
		if (list.length > 0) return list
	}

	if (fallback !== null) {
		return Array.isArray(fallback) ? fallback : [fallback]
	}

	return fallback
}

export function getUniqueErrorMessage(error: PrismaClientKnownRequestError): string {
	const target = error.meta?.target
	if (Array.isArray(target) && target.length > 0) {
		return `Duplicate value for field(s): ${target.join(', ')}`
	}
	if (typeof target === 'string' && target.length > 0) {
		return `Duplicate value for: ${target}`
	}
	return 'Duplicate value already exists'
}
