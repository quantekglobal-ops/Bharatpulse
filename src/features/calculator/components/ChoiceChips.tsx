import Stack from '@mui/material/Stack'
import { AppChip } from '@/components/common/AppChip'
import { choiceChipsStyles as styles } from '@/theme/styles'

interface ChoiceChipsProps<Value extends string> {
  /** Accessible name of the group. */
  label: string
  value: string
  options: { value: Value; label: string }[]
  onChange: (value: Value) => void
}

/** A row of chips of which one is chosen. */
export function ChoiceChips<Value extends string>({ label, value, options, onChange }: ChoiceChipsProps<Value>) {
  return (
    <Stack direction="row" role="group" aria-label={label} sx={styles.root}>
      {options.map((option) => (
        <AppChip
          key={option.value}
          label={option.label}
          selected={option.value === value}
          onClick={() => onChange(option.value)}
        />
      ))}
    </Stack>
  )
}
