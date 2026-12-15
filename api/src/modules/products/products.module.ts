import { Module } from '@nestjs/common'
import { ProductsService } from './products.service.js'
import { ProductsController } from './products.controller.js'
import { AdminProduct } from './admin-products.controller.js'
import { ProductsRepository } from './products.repository.js'
import { UploadModule } from '../upload/upload.module.js'

@Module({
	controllers: [ProductsController, AdminProduct],
	providers: [ProductsService, ProductsRepository],
	imports: [UploadModule],
})
export class ProductsModule {}
