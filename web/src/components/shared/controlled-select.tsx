'use client'

import { Control, Controller, FieldValues, Path } from 'react-hook-form'
import {
	Field,
	FieldError,
	FieldLabel,
	Select,
	SelectContent,
	SelectGroup,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from '@/components/ui'

interface Item {
	label: string
	value: string | null
}

type ControlledSellectProps<T extends FieldValues> = {
	control: Control<T>
	name: Path<T>
	items: Item[]
	label?: string
	placeholder?: string
	required?: boolean
	disabled?: boolean
}

export function ControlledSelect<T extends FieldValues>({
	control,
	name,
	items,
	label,
	placeholder,
	required = false,
	disabled,
}: ControlledSellectProps<T>) {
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
					<Select
						items={items}
						name={field.name}
						value={field.value ?? ''}
						onValueChange={(value) => {
							console.log(value)
							if (value !== null) field.onChange(value)
						}}
						disabled={field.disabled}>
						<SelectTrigger aria-invalid={fieldState.invalid}>
							<SelectValue placeholder={placeholder} />
						</SelectTrigger>
						<SelectContent>
							<SelectGroup>
								{items.map((item) => (
									<SelectItem key={item.value} value={item.value}>
										{item.label}
									</SelectItem>
								))}
							</SelectGroup>
						</SelectContent>
					</Select>

					{fieldState.error && <FieldError errors={[fieldState.error]} />}
				</Field>
			)}
		/>
	)
}
