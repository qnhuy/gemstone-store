import { useFieldArray, useForm, useWatch } from 'react-hook-form'
import {
	CreateProductInput,
	createProductSchema,
	defaultCreateProductValues,
	defaultGemstoneVariant,
	defaultJewelryVariant,
	GemstoneVariantInput,
	JewelryVariantInput,
} from './schemas'
import { zodResolver } from '@hookform/resolvers/zod'
import { toast } from 'sonner'
import { useEffect, useRef } from 'react'

export function useCreateProduct() {
	const { control, handleSubmit, getValues } = useForm<CreateProductInput>({
		resolver: zodResolver(createProductSchema),
		defaultValues: defaultCreateProductValues,
	})
	const savedVariantsRef = useRef({
		gemstone: [{ ...defaultGemstoneVariant }],
		jewelry: [{ ...defaultJewelryVariant }],
	})

	const { fields, append, remove, replace } = useFieldArray({
		control,
		name: 'variants',
	})

	const priceOnRequest = useWatch({ control, name: 'priceOnRequest' })
	const productType = useWatch({ control, name: 'type' })
	const prevProductTypeRef = useRef(productType)

	useEffect(() => {
		const prevType = prevProductTypeRef.current
		if (prevType === productType) return

		// save data
		const currentVariants = getValues('variants')
		if (prevType === 'gemstone') {
			replace(savedVariantsRef.current.jewelry)
			savedVariantsRef.current.gemstone = currentVariants as GemstoneVariantInput[]
		} else {
			replace(savedVariantsRef.current.gemstone)
			savedVariantsRef.current.jewelry = currentVariants as JewelryVariantInput[]
		}

		prevProductTypeRef.current = productType
	}, [getValues, productType, replace])

	function handleAddVariant() {
		if (productType === 'gemstone') {
			append({ ...defaultGemstoneVariant })
		} else {
			append({ ...defaultJewelryVariant })
		}
	}

	function handleRemoveVariant(index: number) {
		remove(index)
	}

	const onSubmit = handleSubmit((data: CreateProductInput) => {
		console.log(data)
		toast.success('create product successfully')
	})

	return {
		control,
		onSubmit,
		handleAddVariant,
		handleRemoveVariant,
		priceOnRequest,
		fields,
		productType,
	}
}
