import { Body, Controller, Get, HttpStatus, Post } from '@nestjs/common'
import { CreateProductDto } from './dto/create-product.dto.js'
import { ProductsService } from './products.service.js'
import { ResponsePayload } from '../../common/types/api-response.type.js'

@Controller('admin/products')
export class AdminProduct {
	constructor(private readonly productService: ProductsService) {}

	@Get()
	findAll() {
		return this.productService.findAll()
	}

	@Post()
	async create(@Body() createProductDto: CreateProductDto) {
		const product = await this.productService.create(createProductDto)
		return new ResponsePayload(product, {
			statusCode: HttpStatus.CREATED,
			messages: ['Product created successfully'],
		})
	}
}
