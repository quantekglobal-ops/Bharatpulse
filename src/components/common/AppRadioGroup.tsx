import FormControl from '@mui/material/FormControl'
import FormControlLabel from '@mui/material/FormControlLabel'
import FormHelperText from '@mui/material/FormHelperText'
import FormLabel from '@mui/material/FormLabel'
import Radio from '@mui/material/Radio'
import RadioGroup from '@mui/material/RadioGroup'
import { useId } from 'react'

export interface AppRadioOption {
  value: string
  label: string
}

interface AppRadioGroupProps {
  label: string
  value: string
  options: AppRadioOption[]
  onChange: (value: string) => void
  /** Side by side instead of one under another. */
  row?: boolean
  required?: boolean
  disabled?: boolean
  error?: boolean
  helperText?: string
}

/** One choice from a few options, all in view. */
export function AppRadioGroup({
  label,
  value,
  options,
  onChange,
  row = true,
  required,
  disabled,
  error,
  helperText,
}: AppRadioGroupProps) {
  const labelId = useId()
  const helperId = useId()
  return (
    <FormControl required={required} disabled={disabled} error={error}>
      <FormLabel id={labelId}>{label}</FormLabel>
      <RadioGroup
        row={row}
        aria-labelledby={labelId}
        aria-describedby={helperText ? helperId : undefined}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      >
        {options.map((option) => (
          <FormControlLabel key={option.value} value={option.value} control={<Radio />} label={option.label} />
        ))}
      </RadioGroup>
      {helperText && <FormHelperText id={helperId}>{helperText}</FormHelperText>}
    </FormControl>
  )
}
