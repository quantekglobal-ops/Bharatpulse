import type { RecordStatus } from '@/interfaces/common'
import { recordStatusLabels } from '@/interfaces/common'
import { statusSwitchStyles as styles } from '@/theme/styles'
import { AppSwitch } from './AppSwitch'

interface StatusSwitchProps {
  status: RecordStatus
  /** What it belongs to, for screen readers, e.g. "Gold". */
  name: string
  onChange: (status: RecordStatus) => void
  disabled?: boolean
}

/** Active or Inactive, for a row of a list. The word beside it says the status, not only the colour. */
export function StatusSwitch({ status, name, onChange, disabled }: StatusSwitchProps) {
  return (
    <AppSwitch
      label={recordStatusLabels[status]}
      accessibleLabel={`Active: ${name}`}
      checked={status === 'active'}
      color="success"
      size="small"
      disabled={disabled}
      onChange={(checked) => onChange(checked ? 'active' : 'inactive')}
      sx={styles.switch}
    />
  )
}
