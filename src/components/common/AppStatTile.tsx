import Box from '@mui/material/Box'
import type { ReactNode } from 'react'
import { AppTypography } from './AppTypography'

interface AppStatTileProps {
  label: string
  /** Theme colour of the value. */
  color?: string
  children: ReactNode
  /** Shown beside the value, or below it when there is no room. */
  extra?: ReactNode
}

/** A bordered label and value. Use inside a `dl`. */
export function AppStatTile({ label, color = 'text.primary', children, extra }: AppStatTileProps) {
  return (
    <Box
      sx={{ height: '100%', px: 1.25, py: 0.75, border: 1, borderColor: 'divider', borderRadius: 1, bgcolor: 'background.default' }}
    >
      <AppTypography variant="caption" component="dt" color="text.secondary">
        {label}
      </AppTypography>
      <Box
        component="dd"
        sx={{ m: 0, display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', columnGap: 1, rowGap: 0.25 }}
      >
        <AppTypography
          variant="subtitle2"
          component="span"
          color={color}
          sx={{ overflowWrap: 'anywhere', fontVariantNumeric: 'tabular-nums' }}
        >
          {children}
        </AppTypography>
        {extra}
      </Box>
    </Box>
  )
}
