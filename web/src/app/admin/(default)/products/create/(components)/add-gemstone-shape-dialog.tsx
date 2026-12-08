'use client'

import { ControlledFileUpload, ControlledInput } from '@/components/shared'
import {
	Button,
	Dialog,
	DialogClose,
	DialogContent,
	DialogFooter,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
	FieldGroup,
} from '@/components/ui'
import { useAddGemstoneShape } from '@/features/product/hooks/use-add-gemstone-shape'

export function AddGemstoneShapeDialog() {
	const { control, onSubmit } = useAddGemstoneShape()

	return (
		<Dialog>
			<DialogTrigger render={<Button>Add shape</Button>} />
			<DialogContent>
				<DialogHeader>
					<DialogTitle>Add gemstone shape</DialogTitle>
				</DialogHeader>
				<form
					onSubmit={(e) => {
						e.stopPropagation()
						onSubmit(e)
					}}
					id='add-gemstone-shape-form'
					noValidate>
					<FieldGroup>
						<ControlledInput
							control={control}
							name='nameEn'
							label='English name'
							placeholder='Enter English name...'
						/>
						<ControlledInput
							control={control}
							name='nameVi'
							label='Vietnamese name'
							placeholder='Enter Vietnamese name...'
						/>
						<ControlledInput
							control={control}
							name='descriptionEn'
							label='English description'
							placeholder='Enter English description...'
						/>
						<ControlledInput
							control={control}
							name='descriptionVi'
							label='Vietnamese description'
							placeholder='Enter Vietnamese description...'
						/>
						<ControlledFileUpload
							control={control}
							name='illustrationImage'
							label='Upload illustration image'
						/>
					</FieldGroup>
				</form>
				<DialogFooter>
					<DialogClose render={<Button variant='secondary'>Cancel</Button>} />
					<Button type='submit' form='add-gemstone-shape-form'>
						Add
					</Button>
				</DialogFooter>
			</DialogContent>
		</Dialog>
	)
}
