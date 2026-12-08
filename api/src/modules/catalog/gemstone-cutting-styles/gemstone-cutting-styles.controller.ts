import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common'
import { GemstoneCuttingStylesService } from './gemstone-cutting-styles.service.js'

@Controller('gemstone-cutting-styles')
export class GemstoneCuttingStylesController {
	constructor(private readonly gemstoneCuttingStylesService: GemstoneCuttingStylesService) {}
	@Get()
	findAll() {
		return this.gemstoneCuttingStylesService.findAll()
	}

	@Get(':id')
	findOne(@Param('id') id: string) {
		return this.gemstoneCuttingStylesService.findOne(+id)
	}
}
