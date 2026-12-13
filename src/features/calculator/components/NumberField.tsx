import InputAdornment from '@mui/material/InputAdornment'
import { AppTextField } from '@/components/common/AppTextField'
import { formatIndianNumber } from '@/utils/format'
import { parseNumber } from '../calculations'

interface NumberFieldProps {
  label: string
  /** The text as typed. */
  value: string
  onChange: (value: string) => void
  min: number
  max: number
  prefix?: string
  suffix?: string
}

/** Text field for a number, with a message if it is missing or out of range. */
export function NumberField({ label, value, onChange, min, max, prefix, suffix }: NumberFieldProps) {
  const isValid = parseNumber(value, min, max) !== undefined
  return (
    <AppTextField
      label={label}
      required
      value={value}
      onChange={(event) => onChange(event.target.value)}
      error={!isValid}
      helperText={
        isValid
          ? undefined
          : `Enter a number from ${formatIndianNumber(min)} to ${formatIndianNumber(max)}`
      }
      startAdornment={prefix && <InputAdornment position="start">{prefix}</InputAdornment>}
      endAdornment={suffix && <InputAdornment position="end">{suffix}</InputAdornment>}
      slotProps={{
        // The decimal keypad of some phones has no minus sign.
        htmlInput: { inputMode: min < 0 ? 'text' : 'decimal', autoComplete: 'off', maxLength: 20 },
      }}
    />
  )
}
