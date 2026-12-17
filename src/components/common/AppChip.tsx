import Chip from '@mui/material/Chip'
import type { ChipProps } from '@mui/material/Chip'

type AppChipProps = Omit<ChipProps, 'size'>

/** A small label, e.g. a kind or state. Colours are the theme's: default, primary, success, warning, info, error. */
export function AppChip(props: AppChipProps) {
  return <Chip size="small" {...props} />
}
