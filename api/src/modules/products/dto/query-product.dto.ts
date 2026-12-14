import { IsEnum, IsOptional, IsString } from 'class-validator'
import { PaginationQueryDto } from '../../../common/dto/pagination-query.dto.js'
import { ProductStatus, ProductType } from '../../../../generated/prisma/enums.js'

export class QueryProductDto extends PaginationQueryDto {
	@IsOptional()
	@IsString()
	search?: string

	@IsOptional()
	@IsEnum(ProductType)
	type?: ProductType
}

export class AdminQueryProductDto extends QueryProductDto {
	@IsOptional()
	@IsEnum(ProductStatus)
	status?: ProductStatus
}
