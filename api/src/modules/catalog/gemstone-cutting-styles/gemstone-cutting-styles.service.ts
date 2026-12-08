import { Injectable } from '@nestjs/common';
import { CreateGemstoneCuttingStyleDto } from './dto/create-gemstone-cutting-style.dto.js';
import { UpdateGemstoneCuttingStyleDto } from './dto/update-gemstone-cutting-style.dto.js';

@Injectable()
export class GemstoneCuttingStylesService {
  create(createGemstoneCuttingStyleDto: CreateGemstoneCuttingStyleDto) {
    return 'This action adds a new gemstoneCuttingStyle';
  }

  findAll() {
    return `This action returns all gemstoneCuttingStyles`;
  }

  findOne(id: number) {
    return `This action returns a #${id} gemstoneCuttingStyle`;
  }

  update(id: number, updateGemstoneCuttingStyleDto: UpdateGemstoneCuttingStyleDto) {
    return `This action updates a #${id} gemstoneCuttingStyle`;
  }

  remove(id: number) {
    return `This action removes a #${id} gemstoneCuttingStyle`;
  }
}
