import {
	CallHandler,
	ExecutionContext,
	HttpStatus,
	Injectable,
	NestInterceptor,
} from '@nestjs/common'
import { map, Observable } from 'rxjs'
import { ApiResponse, ResponsePayload } from '../types/api-response.type.js'

@Injectable()
export class ResponseInterceptor<T> implements NestInterceptor<T, ApiResponse<unknown>> {
	intercept(context: ExecutionContext, next: CallHandler<T>): Observable<ApiResponse<unknown>> {
		const request = context.switchToHttp().getRequest<Request>()

		return next.handle().pipe(
			map((result) => {
				const payload = result instanceof ResponsePayload ? result : null

				return {
					success: true,
					timestamp: new Date().toISOString(),
					endpoint: request.url,
					method: request.method,
					businessCode: payload ? payload.businessCode : null,
					statusCode: payload ? payload.statusCode : HttpStatus.OK,
					messages: payload ? payload.messages : ['success'],
					data: payload ? payload.data : result,
				}
			}),
		)
	}
}
