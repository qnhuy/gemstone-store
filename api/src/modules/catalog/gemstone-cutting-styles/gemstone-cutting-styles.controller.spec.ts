import { Test, TestingModule } from '@nestjs/testing';
import { GemstoneCuttingStylesController } from './gemstone-cutting-styles.controller.js';
import { GemstoneCuttingStylesService } from './gemstone-cutting-styles.service.js';

describe('GemstoneCuttingStylesController', () => {
  let controller: GemstoneCuttingStylesController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [GemstoneCuttingStylesController],
      providers: [GemstoneCuttingStylesService],
    }).compile();

    controller = module.get<GemstoneCuttingStylesController>(GemstoneCuttingStylesController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
