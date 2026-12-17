import Box from '@mui/material/Box'
import type { ReactNode } from 'react'
import { asideLayoutStyles as styles } from '@/theme/styles'

interface AsideLayoutProps {
  /** Above the main content on phones, top of the side column on desktops. */
  top?: ReactNode
  /** Below the main content on phones, under `top` on desktops. */
  bottom?: ReactNode
  /** The main content. */
  children: ReactNode
}

/** One column on phones and tablets; main content with a side column on desktops. */
export function AsideLayout({ top, bottom, children }: AsideLayoutProps) {
  return (
    <Box sx={styles.root(Boolean(top))}>
      {top && <Box sx={styles.top}>{top}</Box>}
      <Box sx={styles.main}>{children}</Box>
      {bottom && <Box sx={styles.bottom}>{bottom}</Box>}
    </Box>
  )
}
