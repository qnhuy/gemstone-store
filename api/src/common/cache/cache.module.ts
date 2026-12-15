import { CacheModule } from '@nestjs/cache-manager'
import { Global, Module } from '@nestjs/common'
import { CacheService } from './cache.service.js'

@Global()
@Module({
	imports: [
		CacheModule.register({
			ttl: 60_000,
		}),
	],
	providers: [CacheService],
	exports: [CacheService],
})
export class AppCacheModule {}
