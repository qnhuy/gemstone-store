import { Test, TestingModule } from '@nestjs/testing'
import { AdminUploadController } from './admin-upload.controller.js'
import { UploadService } from './upload.service.js'

describe('AdminUploadController', () => {
	let controller: AdminUploadController

	beforeEach(async () => {
		const module: TestingModule = await Test.createTestingModule({
			controllers: [AdminUploadController],
			providers: [UploadService],
		}).compile()

		controller = module.get<AdminUploadController>(AdminUploadController)
	})

	it('should be defined', () => {
		expect(controller).toBeDefined()
	})
})
