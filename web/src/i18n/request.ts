import { hasLocale } from 'next-intl'
import { getRequestConfig } from 'next-intl/server'
import { locale as rootLocale } from 'next/root-params'
import { AppLocale, routing } from './routing'

import common from '@/common/i18n.json'
import auth from '@/features/auth/i18n.json'

export default getRequestConfig(async ({ locale: explicitLocale }) => {
	const candidate = explicitLocale ?? (await rootLocale().catch(() => undefined))

	const locale: AppLocale = hasLocale(routing.locales, candidate)
		? candidate
		: routing.defaultLocale

	return {
		locale,
		messages: {
			common: common[locale],
			auth: auth[locale],
		},
	}
})
