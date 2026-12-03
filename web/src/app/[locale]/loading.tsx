import { useTranslations } from 'next-intl'

export default function Loading() {
	const t = useTranslations('common.loadingPage')

	return (
		<div className='min-h-screen flex items-center justify-center'>
			<h1 className='block'>{t('title')}</h1>
		</div>
	)
}
