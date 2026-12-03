import { NestFactory } from '@nestjs/core'
import { AppModule, ObserveInstrument } from './app.module.js'
import { ResponseInterceptor } from './common/interceptors/response.interceptor.js'
import { RequestMethod, ValidationPipe } from '@nestjs/common'
import { AllExceptionsFilter } from './common/filters/all-exceptions.filter.js'

async function bootstrap() {
	const app = await NestFactory.create(AppModule, {
		instrument: ObserveInstrument,
	})
	app.enableShutdownHooks()
	app.setGlobalPrefix('/api', { exclude: [{ path: 'health', method: RequestMethod.GET }] })

	app.useGlobalInterceptors(new ResponseInterceptor())
	app.useGlobalFilters(new AllExceptionsFilter())
	app.useGlobalPipes(
		new ValidationPipe({ transform: true, whitelist: true, forbidNonWhitelisted: true }),
	)

	await app.listen(process.env.PORT ?? 3000)
}
await bootstrap()
