import { Module } from '@nestjs/common'
import { GemstoneShapesService } from './gemstone-shapes.service.js'
import { GemstoneShapesController } from './gemstone-shapes.controller.js'
import { AdminGemstoneShapesController } from './admin-gemstone-shapes.controller.js'

@Module({
	controllers: [GemstoneShapesController, AdminGemstoneShapesController],
	providers: [GemstoneShapesService],
})
export class GemstoneShapesModule {}
