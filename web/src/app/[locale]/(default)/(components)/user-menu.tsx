'use client'

import { Avatar, AvatarImage, Button } from '@/components/ui'
import { useLogin } from '@/features/auth/hooks'
import { Link } from '@/i18n/navigations'

export function UserMenu() {
	const { user } = useLogin()

	if (!user) {
		return (
			<Link href='/login'>
				<Button>Login</Button>
			</Link>
		)
	}

	return (
		<Avatar>
			<AvatarImage src='https://github.com/shadcn.png' alt={user.email} />
		</Avatar>
	)
}
