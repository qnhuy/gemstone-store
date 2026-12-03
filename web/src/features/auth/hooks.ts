import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { createLoginSchema, LoginSchema } from './schemas'
import { loginAction } from './actions'
import { toast } from 'sonner'
import { useRouter } from 'next/navigation'
import { useEffect, useMemo } from 'react'
import { useTranslations } from 'next-intl'

export function useLogin() {
	const t = useTranslations('auth')
	const loginSchema = useMemo(() => createLoginSchema(t), [t])
	const router = useRouter()

	const { handleSubmit, control } = useForm<LoginSchema>({
		resolver: zodResolver(loginSchema),
		defaultValues: {
			email: '',
			password: '',
		},
	})

	useEffect(() => {}, [])

	const onSubmit = handleSubmit(async (data: LoginSchema) => {
		const res = await loginAction(data)
		if (!res?.success) {
			return toast.error(t('loginError'))
		}

		toast.success(t('loginSuccess'))
		router.push('/')
		router.refresh()
	})

	return { control, onSubmit }
}

// export function useRegister() {
// 	const [user, setUser] = useState<z.infer<typeof loginSchema> | null>(null)
// 	const router = useRouter()

// 	const { handleSubmit, control } = useForm<z.infer<typeof loginSchema>>({
// 		resolver: zodResolver(loginSchema),
// 		defaultValues: {
// 			email: '',
// 			password: '',
// 		},
// 	})

// 	useEffect(() => {}, [])

// 	const onSubmit = handleSubmit(async (data: z.infer<typeof loginSchema>) => {
// 		const res = await loginAction(data)
// 		if (!res?.success) {
// 			return toast.error('Login error')
// 		}

// 		setUser(res.user)
// 		toast.success('Login successfully')
// 		router.push('/')
// 		router.refresh()
// 	})

// 	return { control, onSubmit, user }
// }
