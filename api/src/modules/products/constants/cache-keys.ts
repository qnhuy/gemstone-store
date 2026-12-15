import { Locale, ProductType } from '../../../../generated/prisma/enums.js'

const BASE = 'product'
const LIST = `${BASE}:list`

const LIST_BY_LOCALE = (locale: Locale) => `${LIST}:${locale}`

const LIST_BY_PARAMS = ({
	version,
	locale,
	page,
	limit,
	type,
}: {
	version: number
	locale: Locale
	page: number
	limit: number
	type?: ProductType
}) => `${LIST}:v${version}:${locale}:p${page}:l${limit}:t${type ?? 'all'}`

const BY_SLUG = (locale: Locale, slug: string) => `${BASE}:slug:${locale}:${slug}`

export const PRODUCT_CACHE_KEY = {
	LIST,
	LIST_BY_LOCALE,
	LIST_BY_PARAMS,
	BY_SLUG,
} as const
