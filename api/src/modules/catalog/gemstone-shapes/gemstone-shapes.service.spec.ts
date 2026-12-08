import { Test, TestingModule } from '@nestjs/testing';
import { GemstoneShapesService } from './gemstone-shapes.service.js';

describe('GemstoneShapesService', () => {
  let service: GemstoneShapesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [GemstoneShapesService],
    }).compile();

    service = module.get<GemstoneShapesService>(GemstoneShapesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
