import { PublicFooter } from './(components)/public-footer'
import { PublicHeader } from './(components)/public-header'

export default function DefaultLayout({ children }: LayoutProps<'/[locale]'>) {
	return (
		<div className='flex flex-1 flex-col'>
			<PublicHeader />
			<main className='flex-1'>{children}</main>
			<PublicFooter />
		</div>
	)
}
