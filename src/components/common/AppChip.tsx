import Chip from '@mui/material/Chip'
import type { ChipProps } from '@mui/material/Chip'
import { Link } from 'react-router-dom'
import { appChipStyles as styles } from '@/theme/styles'
import type { ToneName } from '@/theme/tones'

export interface AppChipProps extends ChipProps {
  /** Makes the chip a toggle button. */
  selected?: boolean
  /** Category accent colours. */
  tone?: ToneName
  /** Renders the chip as a link to this route. */
  to?: string
}


export function AppChip({ selected, tone, to, sx, ...props }: AppChipProps) {
  const isToggle = selected !== undefined
  const isInteractive = isToggle || Boolean(to)
  return (
    <Chip
      size={isInteractive ? 'medium' : 'small'}
      {...(isToggle && {
        'aria-pressed': selected,
        color: selected ? 'primary' : 'default',
        variant: selected ? 'filled' : 'outlined',
      })}
      {...(to && { component: Link, to, clickable: true })}
      sx={[
        isInteractive && styles.interactive,
        isToggle && !selected && styles.unselectedToggle,
        tone !== undefined && styles.tone(tone),
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
      {...props}
    />
  )
}
