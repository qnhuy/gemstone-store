'use client'

import { Control, Controller, FieldValues, Path } from 'react-hook-form'
import {
	Button,
	Field,
	FieldError,
	FileUpload,
	FileUploadDropzone,
	FileUploadItem,
	FileUploadItemDelete,
	FileUploadItemMetadata,
	FileUploadItemPreview,
	FileUploadList,
	FileUploadProps,
	FileUploadTrigger,
} from '../ui'
import { Upload, X } from 'lucide-react'

type ControlledFileUploadProps<T extends FieldValues> = FileUploadProps & {
	control: Control<T>
	name: Path<T>
	label?: string
	subtitle?: string
}

function normalizeFile(value: unknown): File[] {
	if (Array.isArray(value)) {
		return value.filter((item): item is File => item instanceof File)
	}

	if (typeof value === 'object' && value !== null && value instanceof File) {
		return [value]
	}

	return []
}

export function ControlledFileUpload<T extends FieldValues>({
	control,
	name,
	label,
	subtitle,
	disabled,
	invalid = false,
	...props
}: ControlledFileUploadProps<T>) {
	return (
		<Controller
			control={control}
			name={name}
			disabled={disabled}
			render={({ field, fieldState }) => {
				const files = normalizeFile(field.value)

				return (
					<Field data-invalid={invalid} data-disabled={disabled}>
						<FileUpload
							{...props}
							value={files}
							invalid={fieldState.invalid}
							onValueChange={(nextFiles) => {
								field.onChange(props.multiple ? nextFiles : nextFiles[0])
							}}
							disabled={field.disabled}>
							<FileUploadDropzone>
								<div className='flex flex-col items-center gap-1 text-center'>
									<Upload className='size-5' />
									<p className='text-sm font-medium'>{label}</p>
									<p className='text-xs text-muted-foreground'>{subtitle}</p>
								</div>
								<FileUploadTrigger render={(props) => <Button {...props}>Browse files</Button>} />
							</FileUploadDropzone>
							<FileUploadList>
								{files.map((file) => (
									<FileUploadItem key={`${file.name}-${file.lastModified}`} value={file}>
										<FileUploadItemPreview />
										<FileUploadItemMetadata />
										<FileUploadItemDelete
											render={(props) => (
												<Button {...props}>
													<X />
												</Button>
											)}
										/>
									</FileUploadItem>
								))}
							</FileUploadList>
						</FileUpload>
						{fieldState.error && <FieldError errors={[fieldState.error]} />}
					</Field>
				)
			}}
		/>
	)
}
