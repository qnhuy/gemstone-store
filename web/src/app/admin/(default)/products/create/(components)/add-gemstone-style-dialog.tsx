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
import { useAddGemstoneStyle } from '@/features/product/hooks/use-add-gemstone-style'

export function AddGemstoneCuttingStyleDialog() {
	const { control, onSubmit } = useAddGemstoneStyle()

	return (
		<Dialog>
			<DialogTrigger render={<Button>Add cutting style</Button>} />
			<DialogContent>
				<DialogHeader>
					<DialogTitle>Add new gemstone cutting style</DialogTitle>
				</DialogHeader>
				<form
					onSubmit={(e) => {
						e.stopPropagation()
						onSubmit(e)
					}}
					id='add-gemstone-style-form'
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
							name='descriptionEn'
							label='English description'
							placeholder='Enter English description...'
						/>
						<ControlledInput
							control={control}
							name='nameVi'
							label='Vietnamese name'
							placeholder='Enter Vietnamese name...'
						/>
						<ControlledInput
							control={control}
							name='descriptionVi'
							label='Vietnamese description'
							placeholder='Enter Vietnamese description...'
						/>
					</FieldGroup>
				</form>
				<DialogFooter>
					<DialogClose render={<Button variant='outline'>Cancel</Button>} />
					<Button type='submit' form='add-gemstone-style-form'>
						Add
					</Button>
				</DialogFooter>
			</DialogContent>
		</Dialog>
	)
}
