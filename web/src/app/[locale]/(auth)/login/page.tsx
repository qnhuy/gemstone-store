import { ThemeToggle } from '@/components/shared'
import { LoginForm } from './login-form'
import { Button, Card, CardContent, CardFooter, CardHeader } from '@/components/ui'
import { useTranslations } from 'next-intl'

export default function LoginPage() {
	const t = useTranslations('auth')

	return (
		<div className='min-h-screen flex items-center justify-center'>
			<Card className='w-xl'>
				<CardHeader className='text-2xl font-bold flex justify-between'>
					{t('login')}
					<ThemeToggle />
				</CardHeader>
				<CardContent>
					<LoginForm />
				</CardContent>
				<CardFooter className='justify-end'>
					<Button type='submit' form='login-form'>
						{t('login')}
					</Button>
				</CardFooter>
			</Card>
		</div>
	)
}
