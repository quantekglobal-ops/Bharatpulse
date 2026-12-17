import Checkbox from '@mui/material/Checkbox'
import type { CheckboxProps } from '@mui/material/Checkbox'
import FormControl from '@mui/material/FormControl'
import FormControlLabel from '@mui/material/FormControlLabel'
import FormHelperText from '@mui/material/FormHelperText'
import { useId } from 'react'

interface AppCheckboxProps extends Omit<CheckboxProps, 'onChange'> {
  /** Shown beside the box. */
  label: string
  /** A short line under the label. */
  helperText?: string
  onChange: (checked: boolean) => void
}

export function AppCheckbox({ label, helperText, onChange, disabled, slotProps, ...props }: AppCheckboxProps) {
  const helperId = useId()
  return (
    <FormControl disabled={disabled}>
      <FormControlLabel
        label={label}
        control={
          <Checkbox
            onChange={(event) => onChange(event.target.checked)}
            disabled={disabled}
            slotProps={{
              ...slotProps,
              input: { 'aria-describedby': helperText ? helperId : undefined, ...slotProps?.input },
            }}
            {...props}
          />
        }
      />
      {helperText && <FormHelperText id={helperId}>{helperText}</FormHelperText>}
    </FormControl>
  )
}
