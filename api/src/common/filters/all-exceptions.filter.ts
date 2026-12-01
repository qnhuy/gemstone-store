import { ArgumentsHost, Catch, ExceptionFilter, HttpException, HttpStatus } from '@nestjs/common'
import { ResponseOptions } from '../types/api-response.type.js'

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
	catch(exception: unknown, host: ArgumentsHost) {
		const ctx = host.switchToHttp()
		const request = ctx.getRequest()
		const response = ctx.getResponse()

		let status = HttpStatus.INTERNAL_SERVER_ERROR
		let statusCode = HttpStatus.INTERNAL_SERVER_ERROR
		let messages = ['Internal server error']

		if (exception instanceof HttpException) {
			const res = exception.getResponse()

			if (typeof res === 'string') {
				messages = [res]
			} else if (typeof res === 'object' && res !== null) {
				const body = res as { message: string; error: string; statusCode: number }

				if (body.statusCode) statusCode = body.statusCode
				if (body.message) messages = [body.message]
			}
		}

		response.status(status).json({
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
