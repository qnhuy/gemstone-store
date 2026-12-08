import { Module } from '@nestjs/common';
import { GemstoneCuttingStylesService } from './gemstone-cutting-styles.service.js';
import { GemstoneCuttingStylesController } from './gemstone-cutting-styles.controller.js';

@Module({
  controllers: [GemstoneCuttingStylesController],
  providers: [GemstoneCuttingStylesService],
})
export class GemstoneCuttingStylesModule {}
