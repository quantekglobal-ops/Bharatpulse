import Box from '@mui/material/Box'
import type { ReactNode } from 'react'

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
    <Box
      sx={{
        display: 'grid',
        gap: 2,
        gridTemplateColumns: { xs: 'minmax(0, 1fr)', lg: 'minmax(0, 2fr) minmax(0, 1fr)' },
        gridTemplateRows: { lg: 'auto 1fr' },
        gridTemplateAreas: {
          xs: '"top" "main" "bottom"',
          lg: top ? '"main top" "main bottom"' : '"main bottom" "main bottom"',
        },
      }}
    >
      {top && <Box sx={{ gridArea: 'top' }}>{top}</Box>}
      <Box sx={{ gridArea: 'main' }}>{children}</Box>
      {bottom && <Box sx={{ gridArea: 'bottom', display: 'flex', flexDirection: 'column', gap: 2 }}>{bottom}</Box>}
    </Box>
  )
}
