import { Module } from '@nestjs/common'
import { UploadService } from './upload.service.js'
import { AdminUploadsController } from './admin-upload.controller.js'

@Module({
	controllers: [AdminUploadsController],
	providers: [UploadService],
})
export class UploadModule {}
