import { Test, TestingModule } from '@nestjs/testing';
import { GemstoneCuttingStylesService } from './gemstone-cutting-styles.service.js';

describe('GemstoneCuttingStylesService', () => {
  let service: GemstoneCuttingStylesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [GemstoneCuttingStylesService],
    }).compile();

    service = module.get<GemstoneCuttingStylesService>(GemstoneCuttingStylesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
