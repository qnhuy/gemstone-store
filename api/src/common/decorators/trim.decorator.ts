import { Transform } from 'class-transformer'

export function Trim(emptyToUndefined: boolean = false) {
	return Transform(({ value }: { value: unknown }) => {
		if (typeof value !== 'string') {
			return value
		}
		const trimmed = value.trim()
		if (emptyToUndefined && trimmed === '') {
			return undefined
		}
		return trimmed
	})
}
