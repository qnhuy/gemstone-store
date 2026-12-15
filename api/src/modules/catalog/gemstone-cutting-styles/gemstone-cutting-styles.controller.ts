import { Controller, Get } from '@nestjs/common'
import { GemstoneCuttingStylesService } from './gemstone-cutting-styles.service.js'
import { RequestLocale } from '../../../common/decorators/locale.decorator.js'
import { Locale } from '../../../../generated/prisma/enums.js'
import { ResponsePayload } from '../../../common/types/api-response.type.js'

@Controller('gemstone-cutting-styles')
export class GemstoneCuttingStylesController {
	constructor(private readonly gemstoneCuttingStylesService: GemstoneCuttingStylesService) {}

	@Get()
	async findAll(@RequestLocale() locale: Locale) {
		const styles = await this.gemstoneCuttingStylesService.findAll(locale)
		return new ResponsePayload(styles)
	}
}
