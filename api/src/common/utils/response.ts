export function normalizeResponseMessages(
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
