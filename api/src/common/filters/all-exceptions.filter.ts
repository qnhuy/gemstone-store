import {
	ArgumentsHost,
	Catch,
	ExceptionFilter,
	HttpException,
	HttpStatus,
	Logger,
} from '@nestjs/common'
import { getUniqueErrorMessage, normalizeResponseMessage } from '../utils/response.js'
import { Request, Response } from 'express'
import { PrismaClientKnownRequestError } from '@prisma/client/runtime/client'
import { COMMON_ERROR_CODE } from '../constants/error-codes.js'

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
	private readonly logger = new Logger(AllExceptionsFilter.name)

	catch(exception: unknown, host: ArgumentsHost) {
		const ctx = host.switchToHttp()
		const request = ctx.getRequest<Request>()
		const response = ctx.getResponse<Response>()

		let message: string[] | null = ['Internal server error']
		let statusCode: number = HttpStatus.INTERNAL_SERVER_ERROR
		let errorCode: string | null = null

		if (exception instanceof HttpException) {
			const res = exception.getResponse()
			statusCode = exception.getStatus()

			if (typeof res === 'string') {
				message = normalizeResponseMessage(res, message)
			} else if (typeof res === 'object' && res !== null) {
				const body = res as {
					message?: string | string[]
					statusCode?: number
					errorCode?: string
				}

				if (body.statusCode) statusCode = body.statusCode
				if (body.errorCode) errorCode = body.errorCode
				message = normalizeResponseMessage(body.message, message)
			}
		} else if (exception instanceof PrismaClientKnownRequestError) {
			switch (exception.code) {
				case 'P2002':
					statusCode = HttpStatus.CONFLICT
					errorCode = COMMON_ERROR_CODE.DUPLICATE_VALUE
					message = [getUniqueErrorMessage(exception)]
					break
				case 'P2025':
					statusCode = HttpStatus.NOT_FOUND
					errorCode = COMMON_ERROR_CODE.NOT_FOUND
					message = ['Record not found']
					break
				case 'P2003':
					statusCode = HttpStatus.CONFLICT
					errorCode = COMMON_ERROR_CODE.FOREIGN_KEY_CONFLICT
					message = ['Cannot complete operation because this record is referenced by other data']
					break
			}
		}

		this.logger.error(`${request.method} ${request.originalUrl} -> ${String(exception)}`)

		response.status(statusCode).json({
			success: false,
			timestamp: new Date().toISOString(),
			endpoint: request.originalUrl,
			method: request.method,
			statusCode,
			errorCode,
			message,
			data: null,
		})
	}
}
