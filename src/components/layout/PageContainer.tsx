import Container from '@mui/material/Container'
import Stack from '@mui/material/Stack'
import type { ReactNode } from 'react'
import { PAGE_GAP, PAGE_PADDING_Y, tightBlockRules } from './pageSpacing'

interface PageContainerProps {
  /** Set by layouts that already provide the side margins. */
  disableGutters?: boolean
  children: ReactNode
}

export function PageContainer({ disableGutters = false, children }: PageContainerProps) {
  return (
    <Container disableGutters={disableGutters}>
      <Stack spacing={PAGE_GAP} sx={[{ py: PAGE_PADDING_Y }, tightBlockRules]}>
        {children}
      </Stack>
    </Container>
  )
}
