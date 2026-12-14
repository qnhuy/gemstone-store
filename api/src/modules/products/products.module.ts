import { Module } from '@nestjs/common'
import { ProductsService } from './products.service.js'
import { ProductsController } from './products.controller.js'
import { AdminProduct } from './admin-products.controller.js'
import { UploadService } from '../upload/upload.service.js'

@Module({
	controllers: [ProductsController, AdminProduct],
	providers: [ProductsService],
	imports: [UploadService],
})
export class ProductsModule {}
