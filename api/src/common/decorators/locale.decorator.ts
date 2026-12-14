import { createParamDecorator, ExecutionContext } from '@nestjs/common'
import { Locale } from '../../../generated/prisma/enums.js'
import type { Request } from 'express'

const SUPPORTED_LOCALES = new Set<string>(Object.values(Locale))

export const RequestLocale = createParamDecorator(
	(_data: unknown, ctx: ExecutionContext): Locale => {
		const request = ctx.switchToHttp().getRequest<Request>()
		const raw = request.headers['x-locale']
		if (typeof raw === 'string' && SUPPORTED_LOCALES.has(raw)) {
			return raw as Locale
		}
		return Locale.en
	},
)
