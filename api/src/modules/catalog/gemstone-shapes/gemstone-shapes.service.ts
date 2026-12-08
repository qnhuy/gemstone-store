import { Injectable } from '@nestjs/common';
import { CreateGemstoneShapeDto } from './dto/create-gemstone-shape.dto.js';
import { UpdateGemstoneShapeDto } from './dto/update-gemstone-shape.dto.js';

@Injectable()
export class GemstoneShapesService {
  create(createGemstoneShapeDto: CreateGemstoneShapeDto) {
    return 'This action adds a new gemstoneShape';
  }

  findAll() {
    return `This action returns all gemstoneShapes`;
  }

  findOne(id: number) {
    return `This action returns a #${id} gemstoneShape`;
  }

  update(id: number, updateGemstoneShapeDto: UpdateGemstoneShapeDto) {
    return `This action updates a #${id} gemstoneShape`;
  }

  remove(id: number) {
    return `This action removes a #${id} gemstoneShape`;
  }
}
