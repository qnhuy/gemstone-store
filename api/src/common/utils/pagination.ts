import { DEFAULT_QUERY } from '../constants/default-query.js'
import { PaginationQueryDto } from '../dto/pagination-query.dto.js'

export function getPaginationParams(query: PaginationQueryDto) {
	const page = query.page ?? DEFAULT_QUERY.PAGE
	const limit = query.limit ?? DEFAULT_QUERY.LIMIT
	const skip = (page - 1) * limit

	return {
		page,
		limit,
		skip,
		take: limit,
	}
}

export interface PaginatedResult<T> {
	items: T[]
	meta: {
		page: number
		limit: number
		totalItems: number
		totalPages: number
	}
}

export function createPaginatedResult<T>(
	items: T[],
	totalItems: number,
	page: number,
	limit: number,
): PaginatedResult<T> {
	return {
		items,
		meta: {
			page,
			limit,
			totalPages: Math.ceil(totalItems / limit),
			totalItems,
		},
	}
}
