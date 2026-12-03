'use client'

import { ControlledInput } from '@/components/shared'
import { FieldGroup } from '@/components/ui'
import { useLogin } from '@/features/auth/hooks'
import { useTranslations } from 'next-intl'

export function LoginForm() {
	const t = useTranslations('auth')
	const { control, onSubmit } = useLogin()

	return (
		<form onSubmit={onSubmit} id='login-form'>
			<FieldGroup>
				<ControlledInput
					control={control}
					name='email'
					id='email'
					label='Email'
					placeholder={t('enterEmail')}
					required
				/>
				<ControlledInput
					control={control}
					name='password'
					id='password'
					label={t('password')}
					placeholder={t('enterPassword')}
					required
				/>
			</FieldGroup>
		</form>
	)
}
