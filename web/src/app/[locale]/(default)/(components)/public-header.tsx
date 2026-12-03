import { Cart, Logo } from '@/components/shared'
import { ThemeToggle } from '@/components/shared/theme-toogle'
import { UserMenu } from './user-menu'
import { Link } from '@/i18n/navigations'
import { LocalSwitcher } from '@/components/shared/locale-switcher'

interface HeaderLink {
	title: string
	href: string
}

const headerLinks: HeaderLink[] = [
	{ title: 'Home', href: '/' },
	{ title: 'Jewelry', href: '/jewelries' },
	{ title: 'Stone', href: '/stones' },
	{ title: 'Post', href: '/posts' },
]

export function PublicHeader() {
	return (
		<header className='w-full flex justify-between items-center px-4 py-2'>
			<Logo />
			<ul className='flex gap-3'>
				{headerLinks.map((link) => (
					<li key={link.title}>
						<Link href={link.href} className='text-sm'>
							{link.title}
						</Link>
					</li>
				))}
			</ul>
			<div className='flex justify-between items-center gap-2'>
				<LocalSwitcher />
				<ThemeToggle />
				<Cart />
				<UserMenu />
			</div>
		</header>
	)
}
