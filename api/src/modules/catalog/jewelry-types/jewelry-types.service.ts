import { Injectable } from '@nestjs/common';
import { CreateJewelryTypeDto } from './dto/create-jewelry-type.dto.js';
import { UpdateJewelryTypeDto } from './dto/update-jewelry-type.dto.js';

@Injectable()
export class JewelryTypesService {
  create(createJewelryTypeDto: CreateJewelryTypeDto) {
    return 'This action adds a new jewelryType';
  }

  findAll() {
    return `This action returns all jewelryTypes`;
  }

  findOne(id: number) {
    return `This action returns a #${id} jewelryType`;
  }

  update(id: number, updateJewelryTypeDto: UpdateJewelryTypeDto) {
    return `This action updates a #${id} jewelryType`;
  }

  remove(id: number) {
    return `This action removes a #${id} jewelryType`;
  }
}
