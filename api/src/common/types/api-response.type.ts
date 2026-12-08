import { HttpStatus } from '@nestjs/common'

export type ApiResponse<T> = {
	success: boolean
	timestamp: string
	endpoint: string
	method: string
	statusCode: HttpStatus
	errorCode: string | null
	messages: string[] | null
	data: T | null
}

export type ResponseOptions = {
	messages?: string[]
	statusCode?: HttpStatus
	errorCode?: string
}

export class ResponsePayload<T> {
	public readonly messages: string[]
	public readonly statusCode: HttpStatus
	public readonly errorCode: string | null

	constructor(
		public readonly data: T,
		options: ResponseOptions = {},
	) {
		this.messages = options.messages ?? ['success']
		this.statusCode = options.statusCode ?? HttpStatus.OK
		this.errorCode = options.errorCode ?? null
	}
}
