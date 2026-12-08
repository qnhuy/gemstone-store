import { HttpStatus } from '@nestjs/common'

export type ApiResponse<T> = {
	success: boolean
	timestamp: string
	endpoint: string
	method: string
	statusCode: HttpStatus
	errorCode: string | null
	message: string[] | null
	data: T | null
}

export type ResponseOptions = {
	message?: string[] | string | null
	statusCode?: HttpStatus
	errorCode?: string
}

export class ResponsePayload<T> {
	public readonly message: string[] | string | null
	public readonly statusCode: HttpStatus
	public readonly errorCode: string | null

	constructor(
		public readonly data: T,
		options: ResponseOptions = {},
	) {
		if (options.message === undefined) {
			this.message = ['Success']
		} else {
			this.message = options.message
		}
		this.statusCode = options.statusCode ?? HttpStatus.OK
		this.errorCode = options.errorCode ?? null
	}
}
