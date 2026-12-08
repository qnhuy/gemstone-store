import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { JewelryTypesService } from './jewelry-types.service.js';
import { CreateJewelryTypeDto } from './dto/create-jewelry-type.dto.js';
import { UpdateJewelryTypeDto } from './dto/update-jewelry-type.dto.js';

@Controller('jewelry-types')
export class JewelryTypesController {
  constructor(private readonly jewelryTypesService: JewelryTypesService) {}

  @Post()
  create(@Body() createJewelryTypeDto: CreateJewelryTypeDto) {
    return this.jewelryTypesService.create(createJewelryTypeDto);
  }

  @Get()
  findAll() {
    return this.jewelryTypesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.jewelryTypesService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateJewelryTypeDto: UpdateJewelryTypeDto) {
    return this.jewelryTypesService.update(+id, updateJewelryTypeDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.jewelryTypesService.remove(+id);
  }
}
