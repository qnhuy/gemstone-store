import { ArgumentsHost, Catch, ExceptionFilter, HttpException, HttpStatus } from '@nestjs/common'
import { normalizeResponseMessages } from '../utils/response.js'
import { Request, Response } from 'express'

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
	catch(exception: unknown, host: ArgumentsHost) {
		const ctx = host.switchToHttp()
		const request = ctx.getRequest<Request>()
		const response = ctx.getResponse<Response>()

		let messages: string[] | string | null = 'Internal server error'
		let statusCode: number = HttpStatus.INTERNAL_SERVER_ERROR
		let errorCode: string | null = null

		if (exception instanceof HttpException) {
			const res = exception.getResponse()
			statusCode = exception.getStatus()

			if (typeof res === 'string') {
				messages = normalizeResponseMessages(res, messages)
			} else if (typeof res === 'object' && res !== null) {
				const body = res as { message: string | string[]; statusCode?: number; errorCode?: string }

				if (body.statusCode) statusCode = body.statusCode
				if (body.errorCode) errorCode = body.errorCode
				messages = normalizeResponseMessages(body.message, messages)
			}
		}

		response.status(statusCode).json({
			success: false,
			timestamp: new Date().toISOString(),
			endpoint: request.originalUrl,
			method: request.method,
			statusCode,
			errorCode,
			messages,
			data: null,
		})
	}
}
