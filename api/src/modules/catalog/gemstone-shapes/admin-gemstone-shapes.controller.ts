import { Controller, Get, Post, Body, Patch, Param, Delete, HttpStatus } from '@nestjs/common'
import { GemstoneShapesService } from './gemstone-shapes.service.js'
import { CreateGemstoneShapeDto } from './dto/create-gemstone-shape.dto.js'
import { UpdateGemstoneShapeDto } from './dto/update-gemstone-shape.dto.js'
import { ResponsePayload } from '../../../common/types/api-response.type.js'

@Controller('admin/gemstone-shapes')
export class AdminGemstoneShapesController {
	constructor(private readonly gemstoneShapesService: GemstoneShapesService) {}

	@Post()
	async create(@Body() createGemstoneShapeDto: CreateGemstoneShapeDto) {
		const gemstoneShape = await this.gemstoneShapesService.create(createGemstoneShapeDto)
		return new ResponsePayload(gemstoneShape, {
			statusCode: HttpStatus.CREATED,
			message: 'gemstone shape created successfully',
		})
	}

	@Get()
	findAll() {
		return this.gemstoneShapesService.findAll()
	}

	@Get(':id')
	findOne(@Param('id') id: string) {
		return this.gemstoneShapesService.findOne(+id)
	}

	@Patch(':id')
	update(@Param('id') id: string, @Body() updateGemstoneShapeDto: UpdateGemstoneShapeDto) {
		return this.gemstoneShapesService.update(+id, updateGemstoneShapeDto)
	}

	@Delete(':id')
	remove(@Param('id') id: string) {
		return this.gemstoneShapesService.remove(+id)
	}
}
