import { Module } from '@nestjs/common'
import { JewelryTypesService } from './jewelry-types.service.js'
import { JewelryTypesController } from './jewelry-types.controller.js'
import { AdminJewelryTypesController } from './admin-jewelry-types.controller.js'

@Module({
	controllers: [JewelryTypesController, AdminJewelryTypesController],
	providers: [JewelryTypesService],
})
export class JewelryTypesModule {}
