'use client'

import { Control, Controller, FieldValues, Path } from 'react-hook-form'
import {
	Field,
	FieldError,
	FieldLabel,
	Combobox,
	ComboboxContent,
	ComboboxInput,
	ComboboxItem,
	ComboboxList,
} from '@/components/ui'

type ControlledComboboxProps<T extends FieldValues> = {
	control: Control<T>
	name: Path<T>
	items: string[]
	label?: string
	placeholder?: string
	required?: boolean
	disabled?: boolean
}

export function ControlledCombobox<T extends FieldValues>({
	control,
	name,
	items,
	label,
	placeholder,
	required = false,
	disabled,
}: ControlledComboboxProps<T>) {
	return (
		<Controller
			control={control}
			name={name}
			disabled={disabled}
			render={({ field, fieldState }) => (
				<Field data-invalid={fieldState.invalid} data-disabled={field.disabled}>
					{label && (
						<FieldLabel>
							{label}
							{required && <span className='text-destructive'>*</span>}
						</FieldLabel>
					)}
					<Combobox items={items}>
						<ComboboxInput
							placeholder={placeholder}
							aria-invalid={fieldState.invalid}
							disabled={field.disabled}
						/>
						<ComboboxContent>
							<ComboboxList>
								{(item) => (
									<ComboboxItem key={item} value={item}>
										{item}
									</ComboboxItem>
								)}
							</ComboboxList>
						</ComboboxContent>
					</Combobox>

					{fieldState.error && <FieldError errors={[fieldState.error]} />}
				</Field>
			)}
		/>
	)
}
