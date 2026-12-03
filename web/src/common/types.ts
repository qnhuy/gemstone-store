export interface CommonResponseData {
	first: number | null
	items: number | null
	last: number | null
	next: number | null
	pages: number | null
	prev: number | null
}

export type TranslateFn = (key: string, values?: Record<string, string | number>) => string
