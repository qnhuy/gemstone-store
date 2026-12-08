import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { GemstoneCuttingStylesService } from './gemstone-cutting-styles.service.js';
import { CreateGemstoneCuttingStyleDto } from './dto/create-gemstone-cutting-style.dto.js';
import { UpdateGemstoneCuttingStyleDto } from './dto/update-gemstone-cutting-style.dto.js';

@Controller('gemstone-cutting-styles')
export class GemstoneCuttingStylesController {
  constructor(private readonly gemstoneCuttingStylesService: GemstoneCuttingStylesService) {}

  @Post()
  create(@Body() createGemstoneCuttingStyleDto: CreateGemstoneCuttingStyleDto) {
    return this.gemstoneCuttingStylesService.create(createGemstoneCuttingStyleDto);
  }

  @Get()
  findAll() {
    return this.gemstoneCuttingStylesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.gemstoneCuttingStylesService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateGemstoneCuttingStyleDto: UpdateGemstoneCuttingStyleDto) {
    return this.gemstoneCuttingStylesService.update(+id, updateGemstoneCuttingStyleDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.gemstoneCuttingStylesService.remove(+id);
  }
}
