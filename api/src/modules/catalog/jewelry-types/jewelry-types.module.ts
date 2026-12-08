import { Module } from '@nestjs/common';
import { JewelryTypesService } from './jewelry-types.service.js';
import { JewelryTypesController } from './jewelry-types.controller.js';

@Module({
  controllers: [JewelryTypesController],
  providers: [JewelryTypesService],
})
export class JewelryTypesModule {}
