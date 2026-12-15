import { Cache, CACHE_MANAGER } from '@nestjs/cache-manager'
import { Inject, Injectable } from '@nestjs/common'
import { Locale } from '../../../generated/prisma/enums.js'

@Injectable()
export class CacheService {
	constructor(@Inject(CACHE_MANAGER) private readonly cacheManager: Cache) {}

	async get<T>(key: string): Promise<T | undefined> {
		return await this.cacheManager.get<T>(key)
	}

	async set<T>(key: string, value: T, ttlMs?: number): Promise<void> {
		await this.cacheManager.set(key, value, ttlMs)
	}

	async del(key: string): Promise<void> {
		await this.cacheManager.del(key)
	}

	async getOrSet<T>(key: string, factory: () => Promise<T>, ttlMs?: number): Promise<T> {
		const cached = await this.get<T>(key)
		if (cached !== undefined) {
			return cached
		}

		const value = await factory()
		await this.set(key, value, ttlMs)
		return value
	}

	async getVersion(namespace: string): Promise<number> {
		const version = await this.get<number>(`${namespace}:version`)
		return version ?? 1
	}

	async bumpVersion(namespace: string): Promise<void> {
		const current = await this.getVersion(namespace)
		await this.set(`${namespace}:version`, current + 1, 0)
	}

	async deleteLocalizedKeys(buildKey: (locale: Locale) => string): Promise<void> {
		await Promise.all(Object.values(Locale).map((locale) => this.del(buildKey(locale))))
	}
}
