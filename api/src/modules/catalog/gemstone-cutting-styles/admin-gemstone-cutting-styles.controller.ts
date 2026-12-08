import { Controller, Get, Post, Body, Patch, Param, Delete, HttpStatus } from '@nestjs/common'
import { GemstoneCuttingStylesService } from './gemstone-cutting-styles.service.js'
import { CreateGemstoneCuttingStyleDto } from './dto/create-gemstone-cutting-style.dto.js'
import { UpdateGemstoneCuttingStyleDto } from './dto/update-gemstone-cutting-style.dto.js'
import { ResponsePayload } from '../../../common/types/api-response.type.js'

@Controller('admin/gemstone-cutting-styles')
export class AdminGemstoneCuttingStylesController {
	constructor(private readonly gemstoneCuttingStylesService: GemstoneCuttingStylesService) {}

	@Post()
	async create(@Body() createGemstoneCuttingStyleDto: CreateGemstoneCuttingStyleDto) {
		const cuttingStyle = await this.gemstoneCuttingStylesService.create(
			createGemstoneCuttingStyleDto,
		)
		return new ResponsePayload(cuttingStyle, {
			statusCode: HttpStatus.CREATED,
			message: 'cutting style created successfully',
		})
	}

	@Get()
	findAll() {
		return this.gemstoneCuttingStylesService.findAll()
	}

	@Get(':id')
	findOne(@Param('id') id: string) {
		return this.gemstoneCuttingStylesService.findOne(+id)
	}

	@Patch(':id')
	update(
		@Param('id') id: string,
		@Body() updateGemstoneCuttingStyleDto: UpdateGemstoneCuttingStyleDto,
	) {
		return this.gemstoneCuttingStylesService.update(+id, updateGemstoneCuttingStyleDto)
	}

	@Delete(':id')
	remove(@Param('id') id: string) {
		return this.gemstoneCuttingStylesService.remove(+id)
	}
}
