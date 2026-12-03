'use client'

import { BackButton } from '@/components/shared'
import { useTranslations } from 'next-intl'

interface ErrorPageProps {
	error: Error & { digest?: string }
	reset: () => void
}

export default function ErrorPage({ error }: ErrorPageProps) {
	const t = useTranslations('common.errorPage')

	return (
		<div className='min-h-screen flex items-center justify-center flex-col gap-3'>
			<h1 className='block'>{t('title', { message: error.message })}</h1>
			<p className='text-sm'>{t('tryAgainLater')}</p>
			<div>
				<BackButton />
			</div>
		</div>
	)
}
