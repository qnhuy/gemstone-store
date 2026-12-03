import { ShoppingCart } from 'lucide-react'
import { Button } from '../ui'
import { Link } from '@/i18n/navigations'

export function Cart() {
	return (
		<Link href='/cart'>
			<Button
				size='icon'
				className='rounded-full bg-background hover:bg-foreground/10 text-foreground'>
				<ShoppingCart />
			</Button>
		</Link>
	)
}
