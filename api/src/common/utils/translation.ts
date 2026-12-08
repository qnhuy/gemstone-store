import { BadRequestException } from '@nestjs/common'
import { Locale } from '../../../generated/prisma/enums.js'
import { COMMON_ERROR_CODE } from '../constants/error-codes.js'

export function validateTranslationLocals(
	translations: { locale: Locale }[],
	duplicateErrorCode: string = COMMON_ERROR_CODE.DUPLICATE_LOCALE,
) {
	const locales = new Set<Locale>()
	for (const item of translations) {
		if (locales.has(item.locale)) {
			throw new BadRequestException({
				errorCode: duplicateErrorCode,
				message: `Locale "${item.locale}" is duplicated`,
			})
		}
		locales.add(item.locale)
	}

	if (!locales.has(Locale.en)) {
		throw new BadRequestException({
			errorCode: COMMON_ERROR_CODE.MISSING_ENGLISH_TRANSLATION,
			message: 'English translation (en) is required',
		})
	}
}

export function findEnTranslation<T extends { locale: Locale }>(translations: T[]): T {
	const en = translations.find((item) => item.locale === Locale.en)
	if (!en) {
		throw new BadRequestException({
			errorCode: COMMON_ERROR_CODE.MISSING_ENGLISH_TRANSLATION,
			message: 'English translation (en) is required',
		})
	}
	return en
}
