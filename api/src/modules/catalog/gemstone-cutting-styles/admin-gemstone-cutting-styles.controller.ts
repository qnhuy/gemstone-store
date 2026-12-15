import {
	Controller,
	Get,
	Post,
	Body,
	Patch,
	Param,
	Delete,
	HttpStatus,
	ParseUUIDPipe,
} from '@nestjs/common'
import { GemstoneCuttingStylesService } from './gemstone-cutting-styles.service.js'
import { CreateGemstoneCuttingStyleDto } from './dto/create-gemstone-cutting-style.dto.js'
import { UpdateGemstoneCuttingStyleDto } from './dto/update-gemstone-cutting-style.dto.js'
import { ResponsePayload } from '../../../common/types/api-response.type.js'
import { RequestLocale } from '../../../common/decorators/locale.decorator.js'
import { Locale } from '../../../../generated/prisma/enums.js'

@Controller('admin/gemstone-cutting-styles')
export class AdminGemstoneCuttingStylesController {
	constructor(private readonly gemstoneCuttingStylesService: GemstoneCuttingStylesService) {}

	@Post()
	async create(@Body() createGemstoneCuttingStyleDto: CreateGemstoneCuttingStyleDto) {
		const result = await this.gemstoneCuttingStylesService.create(createGemstoneCuttingStyleDto)
		return new ResponsePayload(result, {
			statusCode: HttpStatus.CREATED,
			message: 'cutting style created successfully',
		})
	}

	@Get()
	findAll(@RequestLocale() locale: Locale) {
		const result = this.gemstoneCuttingStylesService.findAll(locale)
		return new ResponsePayload(result)
	}

	@Patch(':id')
	update(@Param('id') id: string, @Body() dto: UpdateGemstoneCuttingStyleDto) {
		return this.gemstoneCuttingStylesService.update(+id, dto)
	}

	@Delete(':id')
	async remove(@Param('id', ParseUUIDPipe) id: string) {
		await this.gemstoneCuttingStylesService.remove(id)
		return new ResponsePayload(null, {
			statusCode: HttpStatus.NO_CONTENT,
		})
	}
}
