'use client'

import { ControlledFileUpload, ControlledInput, ControlledSelect } from '@/components/shared'
import { Button } from '@/components/ui'
import { AddProductInput } from '@/features/product/schemas/add-product'
import { Trash2 } from 'lucide-react'
import { Control } from 'react-hook-form'
import { AddGemstoneCuttingStyleDialog } from './add-gemstone-style-dialog'
import { AddGemstoneShapeDialog } from './add-gemstone-shape-dialog'
import { AddJewelryTypeDialog } from './add-jewelry-type-dialog'

interface VariantType {
	type: 'gemstone' | 'jewelry'
	control: Control<AddProductInput>
	index: number
	priceOnRequest: boolean
	canRemove: boolean
	onRemove: () => void
}

const gemstoneTypes = [
	{ label: 'Cabochon', value: 'cabochon' },
	{ label: 'Facted', value: 'facted' },
]

const gemstoneShapes = [
	{ label: 'Oval', value: 'oval' },
	{ label: 'Pearl', value: 'pearl' },
]

export function ProductVariant({
	type,
	control,
	canRemove,
	index,
	onRemove,
	priceOnRequest,
}: VariantType) {
	const jewelryTypes = [
		{ label: 'Necklace', value: 'necklace' },
		{ label: 'Bracelet', value: 'bracelet' },
		{ label: 'Ring', value: 'ring' },
	]

	return (
		<div>
			<h3 className='font-medium'>
				{type === 'gemstone' ? 'Gemstone' : 'Jewelry'} Variant #{index + 1}
			</h3>
			{canRemove && (
				<Button variant='destructive' size='icon-sm' onClick={onRemove}>
					<Trash2 />
				</Button>
			)}

			<ControlledInput
				control={control}
				name={`variants.${index}.price`}
				type='number'
				label='Price (USD)'
				placeholder='Enter price...'
				disabled={priceOnRequest}
				required
			/>

			{type === 'gemstone' ? (
				<div>
					<ControlledSelect
						control={control}
						name={`variants.${index}.cuttingStyle`}
						items={gemstoneTypes}
						label='Cutting style'
						placeholder='Select a cutting style...'
						required
					/>
					<AddGemstoneCuttingStyleDialog />
					<ControlledSelect
						control={control}
						name={`variants.${index}.shape`}
						items={gemstoneShapes}
						label='Shape'
						placeholder='Select a shape...'
						required
					/>
					<AddGemstoneShapeDialog />
					<ControlledInput
						control={control}
						name={`variants.${index}.caratWeight`}
						type='number'
						label='Carat weight'
						placeholder='Enter carat weight...'
						required
					/>
					<ControlledInput
						control={control}
						name={`variants.${index}.stock`}
						type='number'
						label='Stock'
						placeholder='Enter stock...'
					/>
					<ControlledInput
						control={control}
						name={`variants.${index}.colorGrade`}
						label='Color grade'
						placeholder='Enter color grade...'
					/>
					<ControlledInput
						control={control}
						name={`variants.${index}.treatment`}
						label='Treatment'
						placeholder='Enter treatment...'
					/>
					<ControlledInput
						control={control}
						name={`variants.${index}.sku`}
						label='SKU'
						placeholder='Enter SKU...'
					/>
					<ControlledInput
						control={control}
						name={`variants.${index}.certificateLab`}
						label='Certificate lab'
						placeholder='Enter certificate lab...'
					/>
					<ControlledInput
						control={control}
						name={`variants.${index}.certificateNumber`}
						label='Certificate number'
						placeholder='Enter certificate number...'
					/>
				</div>
			) : (
				<div>
					<ControlledSelect
						control={control}
						name={`variants.${index}.jewelryType`}
						items={jewelryTypes}
						label='Type'
						required
					/>
					<AddJewelryTypeDialog />
					<ControlledInput
						control={control}
						name={`variants.${index}.size`}
						type='number'
						label='Size'
						placeholder='Enter size...'
						required
					/>
					<ControlledInput
						control={control}
						name={`variants.${index}.metalType`}
						label='Metal type'
						placeholder='Enter metal type...'
						required
					/>
					<ControlledInput
						control={control}
						name={`variants.${index}.chainLengthMm`}
						label='Length (mm)'
						placeholder='Enter length...'
					/>
					<ControlledInput
						control={control}
						name={`variants.${index}.stock`}
						type='number'
						label='Stock'
						placeholder='Enter stock...'
					/>
					<ControlledInput
						control={control}
						name={`variants.${index}.sku`}
						label='SKU'
						placeholder='Enter SKU...'
					/>
					<ControlledInput
						control={control}
						name={`variants.${index}.claspType`}
						label='Clasp type'
						placeholder='Enter clasp type...'
					/>
				</div>
			)}

			<ControlledFileUpload
				control={control}
				name={`variants.${index}.image`}
				label='Drag and drop images here'
				subtitle='Or click to browse (1 image, up to 5MB)'
				maxFiles={1}
				required
			/>
		</div>
	)
}
