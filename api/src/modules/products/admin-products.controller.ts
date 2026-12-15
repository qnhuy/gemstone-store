import {
	Body,
	Controller,
	Delete,
	Get,
	HttpStatus,
	Param,
	ParseUUIDPipe,
	Post,
	Query,
} from '@nestjs/common'
import { CreateProductDto } from './dto/create-product.dto.js'
import { ProductsService } from './products.service.js'
import { ResponsePayload } from '../../common/types/api-response.type.js'
import { AdminQueryProductDto } from './dto/query-product.dto.js'
import { RequestLocale } from '../../common/decorators/locale.decorator.js'
import { Locale } from '../../../generated/prisma/enums.js'

@Controller('admin/products')
export class AdminProduct {
	constructor(private readonly productService: ProductsService) {}

	@Get()
	async findAll(@Query() query: AdminQueryProductDto, @RequestLocale() locale: Locale) {
		const products = await this.productService.findAll(query, locale, query.status)
		return new ResponsePayload(products)
	}

	@Get(':id')
	async findOne(@Param('id', ParseUUIDPipe) id: string, @RequestLocale() locale: Locale) {
		const product = await this.productService.findById(id, locale)
		return new ResponsePayload(product)
	}

	@Post()
	async create(@Body() createProductDto: CreateProductDto) {
		const product = await this.productService.create(createProductDto)
		return new ResponsePayload(product, {
			statusCode: HttpStatus.CREATED,
			message: 'product created successfully',
		})
	}

	@Delete(':id')
	async delete(@Param('id', ParseUUIDPipe) id: string) {
		await this.productService.remove(id)
		return new ResponsePayload(null, {
			message: 'Product deleted successfully',
		})
	}
}
