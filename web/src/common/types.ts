export interface CommonResponseData<T> {
	success: boolean
	timestamp: string
	endpoint: string
	method: string
	statusCode: number
	businessCode: string | null
	messages: string[] | null
	data: T | null
}

export type TranslateFn = (key: string, values?: Record<string, string | number>) => string
