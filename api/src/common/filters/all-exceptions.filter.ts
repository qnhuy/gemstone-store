import { ArgumentsHost, Catch, ExceptionFilter, HttpException, HttpStatus } from '@nestjs/common'
import { normalizeResponseMessages } from '../utils/response.js'

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
	catch(exception: unknown, host: ArgumentsHost) {
		const ctx = host.switchToHttp()
		const request = ctx.getRequest()
		const response = ctx.getResponse()

		let statusCode: number = HttpStatus.INTERNAL_SERVER_ERROR
		let messages: string[] | null = ['Internal server error']

		if (exception instanceof HttpException) {
			const res = exception.getResponse()

			if (typeof res === 'string') {
				messages = normalizeResponseMessages(res, messages)
			} else if (typeof res === 'object' && res !== null) {
				const body = res as { messages?: string[] | string; statusCode?: number }

				statusCode = body.statusCode ? body.statusCode : exception.getStatus()
				messages = normalizeResponseMessages(body.messages, messages)
			}
		}

		response.status(statusCode).json({
			success: false,
			timestamp: new Date().toISOString(),
			endpoint: request.url,
			method: request.method,
			businessCode: null,
			statusCode,
			messages,
			data: null,
		})
	}
}
