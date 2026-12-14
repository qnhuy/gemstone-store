import { Injectable, InternalServerErrorException } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { v2 as cloudinary, UploadApiResponse } from 'cloudinary'
import { UPLOAD } from '../../common/constants/upload.js'

@Injectable()
export class UploadService {
	constructor(configService: ConfigService) {
		cloudinary.config({
			cloud_name: configService.getOrThrow('CLOUDINARY_CLOUD_NAME'),
			api_key: configService.getOrThrow('CLOUDINARY_API_KEY'),
			api_secret: configService.getOrThrow('CLOUDINARY_API_SECRET'),
		})
	}

	async uploadImage(file: Express.Multer.File, folder: string = UPLOAD.PRODUCT_FOLDER_URL) {
		const result = await new Promise<UploadApiResponse>((resolve, reject) => {
			const stream = cloudinary.uploader.upload_stream(
				{ folder, resource_type: 'image' },
				(error, uploadResult) => {
					if (error || !uploadResult) {
						return reject(error ?? new InternalServerErrorException('Upload failed'))
					}
					resolve(uploadResult)
				},
			)
			stream.end(file.buffer)
		})

		return {
			url: result.secure_url,
			publidId: result.public_id,
		}
	}

	async uploadImages(files: Express.Multer.File[], folder: string = UPLOAD.PRODUCT_FOLDER_URL) {
		return await Promise.all(files.map((file) => this.uploadImage(file, folder)))
	}

	async deleteImage(publicId: string) {
		await cloudinary.uploader.destroy(publicId, { resource_type: 'image' })
	}

	extractPublicId(url: string): string | null {
		const match = url.match(/\/upload\/(?:v\d+\/)?(.+)\.[^.]+$/)
		return match ? match[1] : null
	}
}
