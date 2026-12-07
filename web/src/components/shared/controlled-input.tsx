'use client'

import { Control, Controller, FieldValues, Path } from 'react-hook-form'
import { Field, FieldError, FieldLabel, Input } from '@/components/ui'

type ControlledInputProps<T extends FieldValues> = {
	control: Control<T>
	name: Path<T>
	id?: string
	label?: string
	placeholder?: string
	required?: boolean
	disabled?: boolean
	type?: React.HTMLInputTypeAttribute
}

export function ControlledInput<T extends FieldValues>({
	control,
	name,
	id,
	label,
	placeholder,
	required = false,
	type,
	disabled,
}: ControlledInputProps<T>) {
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
					<Input
						{...field}
						type={type}
						id={inputId}
						value={field.value ?? ''}
						onChange={(e) => {
							if (type !== 'number') return field.onChange(e)
							if (e.target.value === '') return field.onChange(undefined)
							field.onChange(e.target.valueAsNumber)
						}}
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
