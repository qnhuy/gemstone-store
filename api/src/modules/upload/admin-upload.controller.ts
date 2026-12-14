import {
	Controller,
	Post,
	Delete,
	UseInterceptors,
	UploadedFile,
	ParseFilePipe,
	MaxFileSizeValidator,
	FileTypeValidator,
	HttpStatus,
	UploadedFiles,
	Body,
} from '@nestjs/common'
import { UploadService } from './upload.service.js'
import { FileInterceptor, FilesInterceptor } from '@nestjs/platform-express'
import { UPLOAD } from '../../common/constants/upload.js'
import { ResponsePayload } from '../../common/types/api-response.type.js'
import { DeleteImageDto } from './dto/delete-image.dto.js'

const imageFilePipe = new ParseFilePipe({
	validators: [
		new MaxFileSizeValidator({ maxSize: UPLOAD.MAX_FILE_SIZE }),
		new FileTypeValidator({ fileType: UPLOAD.ALLOWED_IMAGE_TYPE }),
	],
})

@Controller('admin/upload')
export class AdminUploadController {
	constructor(private readonly uploadsService: UploadService) {}

	@Post('image')
	@UseInterceptors(FileInterceptor('file'))
	async uploadSingle(@UploadedFile(imageFilePipe) file: Express.Multer.File) {
		const image = await this.uploadsService.uploadImage(file)
		return new ResponsePayload(image, {
			statusCode: HttpStatus.CREATED,
			message: 'Iamge uploaded successfully',
		})
	}

	@Post('images')
	@UseInterceptors(FilesInterceptor('files'))
	async uploadMultiple(@UploadedFiles(imageFilePipe) files: Express.Multer.File[]) {
		const images = await this.uploadsService.uploadImages(files)
		return new ResponsePayload(images, {
			statusCode: HttpStatus.CREATED,
			message: 'Images upload successfully',
		})
	}

	@Delete()
	async remove(@Body() dto: DeleteImageDto) {
		await this.uploadsService.deleteImage(dto.publicId)
		return new ResponsePayload(null, {
			statusCode: HttpStatus.NO_CONTENT,
			message: 'Image deleted successfully',
		})
	}
}
