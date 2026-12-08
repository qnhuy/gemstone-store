import { Module } from '@nestjs/common'
import { ProductsService } from './products.service.js'
import { ProductsController } from './products.controller.js'
import { AdminProduct } from './admin-products.controller.js'

@Module({
	controllers: [ProductsController, AdminProduct],
	providers: [ProductsService],
})
export class ProductsModule {}
