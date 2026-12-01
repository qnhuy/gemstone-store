import { HttpStatus } from '@nestjs/common'

export type ApiResponse<T> = {
	success: boolean
	timestamp: string
	endpoint: string
	method: string
	businessCode: string | null
	statusCode: HttpStatus
	messages: string[] | null
	data: T | null
}

export type ResponseOptions = {
	messages?: string[]
	statusCode?: HttpStatus
	businessCode?: string
}

export class ResponsePayload<T> {
	public readonly messages: string[]
	public readonly statusCode: HttpStatus
	public readonly businessCode: string

	constructor(
		public readonly data: T,
		options: ResponseOptions = {},
	) {
		this.messages = options.messages ?? ['success']
		this.statusCode = options.statusCode ?? HttpStatus.OK
		this.businessCode = options.businessCode ?? 'OK'
	}
}
