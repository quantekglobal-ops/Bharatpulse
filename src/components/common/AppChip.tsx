import Chip from '@mui/material/Chip'
import type { ChipProps } from '@mui/material/Chip'
import type { Theme } from '@mui/material/styles'
import { Link } from 'react-router-dom'
import type { ToneName } from '@/theme/tones'

export interface AppChipProps extends ChipProps {
  /** Makes the chip a toggle button. */
  selected?: boolean
  /** Category accent colours. */
  tone?: ToneName
  /** Renders the chip as a link to this route. */
  to?: string
}

const toneStyles = (tone: ToneName) => (theme: Theme) => ({
  color: theme.palette.tones[tone].dark,
  bgcolor: theme.palette.tones[tone].soft,
})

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
        isInteractive && { height: 44, borderRadius: 22, px: 0.5 },
        isToggle && !selected && { bgcolor: 'background.paper' },
        tone !== undefined && toneStyles(tone),
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
      {...props}
    />
  )
}
