import { useForm } from 'react-hook-form'
import {
	addJewelryTypeDefault,
	AddJewelryTypeInput,
	addJewelryTypeSchema,
} from '../schemas/add-jewelry-type'
import { zodResolver } from '@hookform/resolvers/zod'

export function useAddJewelryType() {
	const { control, handleSubmit } = useForm<AddJewelryTypeInput>({
		resolver: zodResolver(addJewelryTypeSchema),
		defaultValues: addJewelryTypeDefault,
	})

	const onSubmit = handleSubmit((data: AddJewelryTypeInput) => {
		console.log(data)
	})

	return { control, onSubmit }
}
