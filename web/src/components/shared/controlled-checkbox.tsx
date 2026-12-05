'use client'

import { Control, Controller, FieldValues, Path } from 'react-hook-form'
import {
	Checkbox,
	Field,
	FieldContent,
	FieldDescription,
	FieldError,
	FieldLabel,
} from '@/components/ui'

type ControlledCheckboxProps<T extends FieldValues> = {
	control: Control<T>
	name: Path<T>
	id?: string
	label?: string
	description?: string
	required?: boolean
	disabled?: boolean
}

export function ControlledCheckbox<T extends FieldValues>({
	control,
	name,
	id,
	label,
	description,
	required = false,
	disabled,
}: ControlledCheckboxProps<T>) {
	const checkboxId = id ?? name

	return (
		<Controller
			control={control}
			name={name}
			disabled={disabled}
			render={({ field, fieldState }) => (
				<Field
					data-invalid={fieldState.invalid}
					data-disabled={field.disabled}
					orientation='horizontal'>
					<Checkbox
						id={checkboxId}
						name={field.name}
						checked={Boolean(field.value)}
						onCheckedChange={(checked) => field.onChange(Boolean(checked))}
						onBlur={field.onBlur}
						disabled={field.disabled}
						aria-invalid={fieldState.invalid}
					/>
					<FieldContent>
						{label && (
							<FieldLabel htmlFor={checkboxId}>
								{label}
								{required && <span className='text-destructive'>*</span>}
							</FieldLabel>
						)}
						{description && <FieldDescription>{description}</FieldDescription>}
						{fieldState.error && <FieldError errors={[fieldState.error]} />}
					</FieldContent>
				</Field>
			)}
		/>
	)
}
