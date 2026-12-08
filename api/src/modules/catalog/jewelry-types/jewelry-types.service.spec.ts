import { Test, TestingModule } from '@nestjs/testing';
import { JewelryTypesService } from './jewelry-types.service.js';

describe('JewelryTypesService', () => {
  let service: JewelryTypesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [JewelryTypesService],
    }).compile();

    service = module.get<JewelryTypesService>(JewelryTypesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
