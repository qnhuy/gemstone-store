import { Button } from '@/components/ui'
import Link from 'next/link'

export default function GemstonesPage() {
	return (
		<div>
			<h1>Gemstone Page</h1>
			<Link href='/admin/products/create'>
				<Button>Create new Product</Button>
			</Link>
		</div>
	)
}
