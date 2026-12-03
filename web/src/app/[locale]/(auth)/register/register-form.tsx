'use client'

import { ControlledInput } from '@/components/shared'
import { FieldGroup } from '@/components/ui'
import { useLogin } from '@/features/auth/hooks'

export function LoginForm() {
	const { control, onSubmit } = useLogin()

	return (
		<form onSubmit={onSubmit} id='login-form'>
			<FieldGroup>
				<ControlledInput
					control={control}
					name='email'
					id='email'
					label='Email'
					placeholder='Enter email...'
					required
				/>
				<ControlledInput
					control={control}
					name='password'
					id='password'
					label='Password'
					placeholder='Enter password...'
					required
				/>
			</FieldGroup>
		</form>
	)
}
