import { addGemstoneStyleDefault, addGemstoneStyleSchema } from './../schemas/add-gemstone-style'
import { useForm } from 'react-hook-form'
import { AddGemstoneStyleInput } from '../schemas/add-gemstone-style'
import { zodResolver } from '@hookform/resolvers/zod'

export function useAddGemstoneStyle() {
	const { control, handleSubmit } = useForm<AddGemstoneStyleInput>({
		resolver: zodResolver(addGemstoneStyleSchema),
		defaultValues: addGemstoneStyleDefault,
	})

	const onSubmit = handleSubmit((data: AddGemstoneStyleInput) => {
		console.log(data)
	})

	return { control, onSubmit }
}
