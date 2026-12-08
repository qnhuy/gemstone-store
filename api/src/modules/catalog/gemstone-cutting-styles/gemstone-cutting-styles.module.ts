import { Module } from '@nestjs/common'
import { GemstoneCuttingStylesService } from './gemstone-cutting-styles.service.js'
import { GemstoneCuttingStylesController } from './gemstone-cutting-styles.controller.js'
import { AdminGemstoneCuttingStylesController } from './admin-gemstone-cutting-styles.controller.js'

@Module({
	controllers: [GemstoneCuttingStylesController, AdminGemstoneCuttingStylesController],
	providers: [GemstoneCuttingStylesService],
})
export class GemstoneCuttingStylesModule {}
