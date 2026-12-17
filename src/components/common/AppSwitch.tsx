import FormControlLabel from '@mui/material/FormControlLabel'
import Switch from '@mui/material/Switch'
import type { SwitchProps } from '@mui/material/Switch'

interface AppSwitchProps extends Omit<SwitchProps, 'onChange'> {
  /** Shown beside the switch. */
  label: string
  /** For screen readers, when the visible label alone does not say what it changes, e.g. "Active: Gold". */
  accessibleLabel?: string
  onChange: (checked: boolean) => void
}

export function AppSwitch({ label, accessibleLabel, onChange, slotProps, ...props }: AppSwitchProps) {
  return (
    <FormControlLabel
      label={label}
      control={
        <Switch
          onChange={(event) => onChange(event.target.checked)}
          slotProps={{ ...slotProps, input: { 'aria-label': accessibleLabel, ...slotProps?.input } }}
          {...props}
        />
      }
    />
  )
}
