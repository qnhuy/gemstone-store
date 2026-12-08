import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from '@nestjs/common'
import type { Request, Response } from 'express'
import { map, Observable } from 'rxjs'
import { ApiResponse, ResponsePayload } from '../types/api-response.type.js'
import { normalizeResponseMessages } from '../utils/response.js'

@Injectable()
export class ResponseInterceptor<T> implements NestInterceptor<T, ApiResponse<unknown>> {
	intercept(context: ExecutionContext, next: CallHandler<T>): Observable<ApiResponse<unknown>> {
		const http = context.switchToHttp()
		const request = http.getRequest<Request>()
		const response = http.getResponse<Response>()

		return next.handle().pipe(
			map((result) => {
				const payload = result instanceof ResponsePayload ? result : null
				const messages = normalizeResponseMessages(payload?.messages)
				let statusCode = response.statusCode
				if (payload) {
					statusCode = payload.statusCode
					response.status(statusCode)
				}

				return {
					success: true,
					timestamp: new Date().toISOString(),
					endpoint: request.originalUrl,
					method: request.method,
					statusCode,
					errorCode: payload ? payload.errorCode : null,
					messages,
					data: payload ? payload.data : result,
				}
			}),
		)
	}
}
