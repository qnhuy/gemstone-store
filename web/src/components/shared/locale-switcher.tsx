'use client'

import { usePathname, useRouter } from '@/i18n/navigations'
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '../ui'
import { Suspense, useTransition } from 'react'
import { useSearchParams } from 'next/navigation'
import { useLocale } from 'next-intl'

const locales = [
	{ label: 'English', value: 'en' },
	{ label: 'Tiếng Việt', value: 'vi' },
]

function LocalSwitcherContent() {
	const currentLocale = useLocale()
	const router = useRouter()
	const pathname = usePathname()
	const searchParams = useSearchParams()
	const [isPending, startTransition] = useTransition()

	function handleChangeLocale(value: string | null) {
		if (!value || value === currentLocale) return

		startTransition(() => {
			router.replace(
				{ pathname, query: Object.fromEntries(searchParams.entries()) },
				{ locale: value, scroll: false },
			)
		})
	}

	return (
		<Suspense fallback={<div className='w-24 h-8' />}>
			<Select
				items={locales}
				value={currentLocale}
				onValueChange={handleChangeLocale}
				disabled={isPending}>
				<SelectTrigger>
					<SelectValue />
				</SelectTrigger>
				<SelectContent alignItemWithTrigger={false}>
					<SelectGroup>
						{locales.map((locale) => (
							<SelectItem key={locale.value} value={locale.value}>
								{locale.label}
							</SelectItem>
						))}
					</SelectGroup>
				</SelectContent>
			</Select>
		</Suspense>
	)
}

export function LocalSwitcher() {
	return (
		<Suspense>
			<LocalSwitcherContent />
		</Suspense>
	)
}
