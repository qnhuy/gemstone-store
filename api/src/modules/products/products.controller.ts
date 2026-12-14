import { Controller, Get, Param, Query } from '@nestjs/common'
import { ProductsService } from './products.service.js'
import { ResponsePayload } from '../../common/types/api-response.type.js'
import { QueryProductDto } from './dto/query-product.dto.js'
import { RequestLocale } from '../../common/decorators/locale.decorator.js'
import { Locale, ProductStatus } from '../../../generated/prisma/enums.js'

@Controller('products')
export class ProductsController {
	constructor(private readonly productsService: ProductsService) {}

	@Get()
	async findAll(@Query() query: QueryProductDto, @RequestLocale() locale: Locale) {
		const products = await this.productsService.findAll(query, locale, ProductStatus.ACTIVE)
		return new ResponsePayload(products)
	}

	@Get(':slug')
	async findOne(@Param('slug') slug: string, @RequestLocale() locale: Locale) {
		const product = await this.productsService.findBySlug(slug, locale)
		return new ResponsePayload(product)
	}
}
