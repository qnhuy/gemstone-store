'use client'

import { Control, Controller, FieldValues, Path } from 'react-hook-form'
import { Field, FieldError, FieldLabel, Textarea } from '@/components/ui'

type ControlledTextareaProps<T extends FieldValues> = {
	control: Control<T>
	name: Path<T>
	id?: string
	label?: string
	placeholder?: string
	required?: boolean
	disabled?: boolean
}

export function ControlledTextarea<T extends FieldValues>({
	control,
	name,
	id,
	label,
	placeholder,
	required = false,
	disabled,
}: ControlledTextareaProps<T>) {
	const inputId = id ?? name

	return (
		<Controller
			control={control}
			name={name}
			disabled={disabled}
			render={({ field, fieldState }) => (
				<Field data-invalid={fieldState.invalid} data-disabled={field.disabled}>
					{label && (
						<FieldLabel htmlFor={inputId}>
							{label}
							{required && <span className='text-destructive'>*</span>}
						</FieldLabel>
					)}
					<Textarea
						{...field}
						id={inputId}
						value={field.value ?? ''}
						placeholder={placeholder}
						disabled={field.disabled}
						aria-invalid={fieldState.invalid}
					/>
					{fieldState.error && <FieldError errors={[fieldState.error]} />}
				</Field>
			)}
		/>
	)
}
