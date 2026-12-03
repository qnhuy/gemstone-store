'use client'

import { useRouter } from 'next/navigation'
import { Button, ButtonProps } from '../ui'
import { ArrowLeft } from 'lucide-react'

export function BackButton({ ...props }: ButtonProps) {
	const router = useRouter()

	return (
		<Button {...props} onClick={() => router.back()}>
			<ArrowLeft />
			Back
		</Button>
	)
}
