import { Module } from '@nestjs/common';
import { GemstoneCuttingStylesModule } from './gemstone-cutting-styles/gemstone-cutting-styles.module.js';
import { GemstoneShapesModule } from './gemstone-shapes/gemstone-shapes.module.js';
import { JewelryTypesModule } from './jewelry-types/jewelry-types.module.js';

@Module({
  imports: [GemstoneCuttingStylesModule, GemstoneShapesModule, JewelryTypesModule]
})
export class CatalogModule {}
