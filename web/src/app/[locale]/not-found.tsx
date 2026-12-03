'use client'

import { useTranslations } from 'next-intl'
import { usePathname } from 'next/navigation'
import { Button } from '@/components/ui'
import { Link } from '@/i18n/navigations'
import { BackButton } from '@/components/shared'

export default function NotFoundPage() {
	const t = useTranslations('common.notFoundPage')
	const pathname = usePathname()

	return (
		<div className='min-h-screen flex flex-col items-center justify-center gap-3'>
			<h1>{t('title')}</h1>
			<p>{t('routeNotFound', { route: pathname })}</p>
			<div className='flex gap-4'>
				<BackButton />
				<Button>
					<Link href='/'>{t('home')}</Link>
				</Button>
			</div>
		</div>
	)
}
