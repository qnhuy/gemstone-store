import { Test, TestingModule } from '@nestjs/testing';
import { GemstoneShapesController } from './gemstone-shapes.controller.js';
import { GemstoneShapesService } from './gemstone-shapes.service.js';

describe('GemstoneShapesController', () => {
  let controller: GemstoneShapesController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [GemstoneShapesController],
      providers: [GemstoneShapesService],
    }).compile();

    controller = module.get<GemstoneShapesController>(GemstoneShapesController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
