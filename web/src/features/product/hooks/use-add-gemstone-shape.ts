import { useForm } from 'react-hook-form'
import {
	addGemstoneShapeDefault,
	AddGemstoneShapeInput,
	addGemstoneShapeSchema,
} from '../schemas/add-gemstone-shape'
import { zodResolver } from '@hookform/resolvers/zod'

export function useAddGemstoneShape() {
	const { control, handleSubmit } = useForm<AddGemstoneShapeInput>({
		resolver: zodResolver(addGemstoneShapeSchema),
		defaultValues: addGemstoneShapeDefault,
	})

	const onSubmit = handleSubmit((data: AddGemstoneShapeInput) => {
		console.log(data)
	})

	return { control, onSubmit }
}
