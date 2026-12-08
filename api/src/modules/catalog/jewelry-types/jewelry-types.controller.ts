import { Controller, Get, Param } from '@nestjs/common'
import { JewelryTypesService } from './jewelry-types.service.js'

@Controller('jewelry-types')
export class JewelryTypesController {
	constructor(private readonly jewelryTypesService: JewelryTypesService) {}

	@Get()
	findAll() {
		return this.jewelryTypesService.findAll()
	}

	@Get(':id')
	findOne(@Param('id') id: string) {
		return this.jewelryTypesService.findOne(+id)
	}
}
