'use client'

import { ControlledInput } from '@/components/shared'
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
import { useAddJewelryType } from '@/features/product/hooks/use-add-jewelry-type'

export function AddJewelryTypeDialog() {
	const { control, onSubmit } = useAddJewelryType()

	return (
		<Dialog>
			<DialogTrigger render={<Button>Add new type</Button>} />
			<DialogContent>
				<DialogHeader>
					<DialogTitle>Add jewelry type</DialogTitle>
				</DialogHeader>
				<form
					onSubmit={(e) => {
						e.stopPropagation()
						onSubmit(e)
					}}
					id='add-jewelry-type-form'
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
					</FieldGroup>
				</form>
				<DialogFooter>
					<DialogClose render={<Button variant='outline'>Cancel</Button>} />
					<Button type='submit' form='add-jewelry-type-form'>
						Add
					</Button>
				</DialogFooter>
			</DialogContent>
		</Dialog>
	)
}
