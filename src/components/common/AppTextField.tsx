import TextField from '@mui/material/TextField'
import type { TextFieldProps } from '@mui/material/TextField'
import type { ReactNode } from 'react'

export type AppTextFieldProps = TextFieldProps & {
  /** Always required. With `hideLabel` it is only read out by screen readers. */
  label: string
  hideLabel?: boolean
  startAdornment?: ReactNode
  endAdornment?: ReactNode
}

export function AppTextField({
  label,
  hideLabel = false,
  startAdornment,
  endAdornment,
  slotProps,
  ...props
}: AppTextFieldProps) {
  return (
    <TextField
      label={hideLabel ? undefined : label}
      slotProps={{
        ...slotProps,
        input: { startAdornment, endAdornment, ...slotProps?.input },
        htmlInput: { 'aria-label': hideLabel ? label : undefined, ...slotProps?.htmlInput },
      }}
      {...props}
    />
  )
}
