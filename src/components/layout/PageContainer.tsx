import Container from '@mui/material/Container'
import Stack from '@mui/material/Stack'
import type { ReactNode } from 'react'
import { PAGE_GAP, pageContainerStyles as styles } from '@/theme/styles'

interface PageContainerProps {
  /** Set by layouts that already provide the side margins. */
  disableGutters?: boolean
  children: ReactNode
}

export function PageContainer({ disableGutters = false, children }: PageContainerProps) {
  return (
    <Container disableGutters={disableGutters}>
      <Stack spacing={PAGE_GAP} sx={styles.root}>
        {children}
      </Stack>
    </Container>
  )
}
