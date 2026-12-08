import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common'
import { GemstoneShapesService } from './gemstone-shapes.service.js'
import { CreateGemstoneShapeDto } from './dto/create-gemstone-shape.dto.js'
import { UpdateGemstoneShapeDto } from './dto/update-gemstone-shape.dto.js'

@Controller('gemstone-shapes')
export class GemstoneShapesController {
	constructor(private readonly gemstoneShapesService: GemstoneShapesService) {}

	@Get()
	findAll() {
		return this.gemstoneShapesService.findAll()
	}

	@Get(':id')
	findOne(@Param('id') id: string) {
		return this.gemstoneShapesService.findOne(+id)
	}
}
