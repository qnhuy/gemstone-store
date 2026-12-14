import { PrismaPg } from '@prisma/adapter-pg'
import { Injectable, Logger, OnModuleDestroy, OnModuleInit } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { PrismaClient } from '../../../generated/prisma/client.js'

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
	private readonly logger = new Logger(PrismaService.name)

	constructor(configService: ConfigService) {
		const adapter = new PrismaPg({
			connectionString: configService.getOrThrow<string>('DATABASE_URL'),
		})
		super({ adapter })
	}

	async onModuleInit() {
		try {
			await this.$connect()
			await this.$queryRaw`SELECT 1`
			this.logger.log('Database connected')
		} catch (error) {
			this.logger.error('Failed to connect to database', String(error))
			throw error
		}
	}

	async onModuleDestroy() {
		await this.$disconnect()
	}
}
