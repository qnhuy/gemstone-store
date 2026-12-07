export function normalizeResponseMessages(
	input: unknown,
	fallback: string[] | null = null,
): string[] | null {
	if (input === null) return null
	if (typeof input === 'string') return [input]
	if (Array.isArray(input)) {
		const list = input.filter((item): item is string => typeof item === 'string')
		if (list.length > 0) return list
	}
	return fallback
}
