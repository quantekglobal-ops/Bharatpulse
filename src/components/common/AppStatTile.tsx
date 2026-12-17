import Box from '@mui/material/Box'
import type { ReactNode } from 'react'
import { appStatTileStyles as styles } from '@/theme/styles'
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
    <Box sx={styles.root}>
      <AppTypography variant="caption" component="dt" color="text.secondary">
        {label}
      </AppTypography>
      <Box component="dd" sx={styles.value}>
        <AppTypography variant="subtitle2" component="span" color={color} sx={styles.number}>
          {children}
        </AppTypography>
        {extra}
      </Box>
    </Box>
  )
}
