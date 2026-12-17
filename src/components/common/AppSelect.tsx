import MenuItem from '@mui/material/MenuItem'
import { AppTextField } from './AppTextField'
import type { AppTextFieldProps } from './AppTextField'

export interface AppSelectOption {
  value: string
  label: string
}

type AppSelectProps = Omit<AppTextFieldProps, 'select' | 'onChange' | 'value' | 'children'> & {
  value: string
  options: AppSelectOption[]
  onChange: (value: string) => void
}

/** A drop-down list. Takes the text field's props too: required, error, helperText, disabled, size. */
export function AppSelect({ options, onChange, ...props }: AppSelectProps) {
  return (
    <AppTextField select onChange={(event) => onChange(event.target.value)} {...props}>
      {options.map(({ value, label }) => (
        <MenuItem key={value} value={value}>
          {label}
        </MenuItem>
      ))}
    </AppTextField>
  )
}
