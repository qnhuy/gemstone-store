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
}

export function ControlledInput<T extends FieldValues>({
	control,
	name,
	id,
	label,
	placeholder,
	required = false,
}: ControlledInputProps<T>) {
	return (
		<Controller
			control={control}
			name={name}
			render={({ field, fieldState }) => (
				<Field>
					{label && id && (
						<FieldLabel htmlFor={id}>
							{label}
							{required && <span className='text-destructive'>*</span>}
						</FieldLabel>
					)}
					<Input {...field} id={id} placeholder={placeholder} aria-invalid={fieldState.invalid} />
					{fieldState.error && <FieldError errors={[fieldState.error]} />}
				</Field>
			)}
		/>
	)
}
