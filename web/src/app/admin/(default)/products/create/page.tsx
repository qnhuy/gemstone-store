'use client'

import {
	ControlledInput,
	ControlledCheckbox,
	ControlledSelect,
	ControlledFileUpload,
	ControlledTextarea,
} from '@/components/shared'
import { Button, FieldGroup } from '@/components/ui'
import { Plus } from 'lucide-react'
import { useAddProduct } from '@/features/product/hooks/use-add-product'
import { ProductVariant } from './(components)/product-variant'
import { ControlledCombobox } from '@/components/shared/controlled-combobox'

const countries = ['England', 'Thailand', 'Vietnam']

export default function CreateGemstonePage() {
	const {
		control,
		onSubmit,
		handleAddVariant,
		priceOnRequest,
		fields,
		handleRemoveVariant,
		productType,
	} = useAddProduct()

	const productTiers = [
		{ label: 'Normal', value: 'normal' },
		{ label: 'High', value: 'high' },
	]

	const productTypes = [
		{ label: 'Gemstone', value: 'gemstone' },
		{ label: 'Jewelry', value: 'jewelry' },
	]

	return (
		<div>
			<h1>Create New Product</h1>
			<form onSubmit={onSubmit} noValidate>
				<FieldGroup>
					<ControlledInput
						control={control}
						name='nameEn'
						label='English name'
						placeholder='Enter English name...'
						required
					/>
					<ControlledTextarea
						control={control}
						name='descriptionEn'
						label='English description'
						placeholder='Enter English description...'
					/>
					<ControlledInput
						control={control}
						name='nameVi'
						label='Vietnamese name'
						placeholder='Enter Vietnamese name...'
						required
					/>
					<ControlledTextarea
						control={control}
						label='Vietnamese description'
						name='descriptionVi'
						placeholder='Enter Vietnamese description...'
					/>
					<ControlledSelect
						control={control}
						name='tier'
						items={productTiers}
						label='Select tier'
						required
					/>
					<ControlledInput
						control={control}
						name='weight'
						type='number'
						label='Weight'
						placeholder='Enter weight...'
						required
					/>
					<ControlledSelect
						control={control}
						name='type'
						items={productTypes}
						label='Product type'
						required
					/>
					<ControlledCombobox
						control={control}
						name='origin'
						items={countries}
						label='Origin'
						placeholder='Select origin country...'
					/>
					<ControlledCheckbox control={control} name='priceOnRequest' label='Contact for more' />
					<ControlledFileUpload
						control={control}
						name='images'
						label='Drag and drop images here'
						subtitle='Or click to browse (max 10 images, each up to 5MB)'
						multiple
						maxFiles={10}
						required
					/>
					<ControlledInput
						control={control}
						name='metaTitle'
						label='Meta title'
						placeholder='Enter meta title...'
					/>
					<ControlledTextarea
						control={control}
						name='metaDescription'
						label='Meta description'
						placeholder='Enter meta description...'
					/>
				</FieldGroup>

				{fields.map((item, index) => (
					<ProductVariant
						key={item.id}
						index={index}
						control={control}
						priceOnRequest={priceOnRequest}
						type={productType}
						canRemove={fields.length > 1}
						onRemove={() => handleRemoveVariant(index)}
					/>
				))}

				<div>
					<Button onClick={handleAddVariant}>
						<Plus />
						Add Variant
					</Button>
				</div>
				<Button type='submit'>Create product</Button>
			</form>
		</div>
	)
}
