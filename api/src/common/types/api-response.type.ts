import { HttpStatus } from '@nestjs/common'

export type ApiResponse<T> = {
	success: boolean
	timestamp: string
	endpoint: string
	method: string
	statusCode: HttpStatus
	errorCode: string | null
	messages: string[] | string | null
	data: T | null
}

export type ResponseOptions = {
	messages?: string[] | string | null
	statusCode?: HttpStatus
	errorCode?: string
}

export class ResponsePayload<T> {
	public readonly messages: string[] | string | null
	public readonly statusCode: HttpStatus
	public readonly errorCode: string | null

	constructor(
		public readonly data: T,
		options: ResponseOptions = {},
	) {
		this.messages = options.messages ?? ['Success']
		this.statusCode = options.statusCode ?? HttpStatus.OK
		this.errorCode = options.errorCode ?? null
	}
}
