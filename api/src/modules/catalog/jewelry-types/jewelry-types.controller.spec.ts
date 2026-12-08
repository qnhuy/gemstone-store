import { Test, TestingModule } from '@nestjs/testing';
import { JewelryTypesController } from './jewelry-types.controller.js';
import { JewelryTypesService } from './jewelry-types.service.js';

describe('JewelryTypesController', () => {
  let controller: JewelryTypesController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [JewelryTypesController],
      providers: [JewelryTypesService],
    }).compile();

    controller = module.get<JewelryTypesController>(JewelryTypesController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
