import { Controller, Get, Post, Body, Patch, Param, Delete, HttpStatus } from '@nestjs/common'
import { JewelryTypesService } from './jewelry-types.service.js'
import { CreateJewelryTypeDto } from './dto/create-jewelry-type.dto.js'
import { UpdateJewelryTypeDto } from './dto/update-jewelry-type.dto.js'
import { ResponsePayload } from '../../../common/types/api-response.type.js'

@Controller('admin/jewelry-types')
export class AdminJewelryTypesController {
	constructor(private readonly jewelryTypesService: JewelryTypesService) {}

	@Post()
	async create(@Body() createJewelryTypeDto: CreateJewelryTypeDto) {
		const jewelryType = await this.jewelryTypesService.create(createJewelryTypeDto)
		return new ResponsePayload(jewelryType, {
			statusCode: HttpStatus.CREATED,
			message: 'jewelry type create successfully',
		})
	}

	@Get()
	findAll() {
		return this.jewelryTypesService.findAll()
	}

	@Get(':id')
	findOne(@Param('id') id: string) {
		return this.jewelryTypesService.findOne(+id)
	}

	@Patch(':id')
	update(@Param('id') id: string, @Body() updateJewelryTypeDto: UpdateJewelryTypeDto) {
		return this.jewelryTypesService.update(+id, updateJewelryTypeDto)
	}

	@Delete(':id')
	remove(@Param('id') id: string) {
		return this.jewelryTypesService.remove(+id)
	}
}
