import { BadRequestException, ConflictException } from '@nestjs/common'
import slugify from 'slugify'
import { COMMON_ERROR_CODE } from '../constants/error-codes.js'

export function createSlug(text: string): string {
	return slugify(text, { lower: true, strict: true, locale: 'vi', trim: true })
}

interface ResolveSlugOption {
	customSlug?: string
	fallbackName: string
	allowAutoSuffix?: boolean
	exists: (slug: string) => Promise<boolean>
}

export async function resolveUniqueSlug({
	customSlug,
	fallbackName,
	allowAutoSuffix = false,
	exists,
}: ResolveSlugOption) {
	const baseSlug = createSlug(customSlug ?? fallbackName)
	if (!baseSlug) {
		throw new BadRequestException({
			errorCode: COMMON_ERROR_CODE.INVALID_SLUG,
			message: 'Slug is invalid',
		})
	}

	if (customSlug && !!allowAutoSuffix) {
		if (await exists(baseSlug)) {
			throw new ConflictException({
				errorCode: COMMON_ERROR_CODE.SLUG_ALREADY_EXISTS,
				message: `Slug "${baseSlug}" already exists`,
			})
		}
	}

	let candidate = baseSlug
	let suffix = 2
	while (await exists(candidate)) {
		candidate = `${baseSlug}-${suffix}`
		suffix += 1
	}
	return candidate
}
