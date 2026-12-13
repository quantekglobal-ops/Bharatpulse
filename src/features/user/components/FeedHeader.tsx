import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import type { ReactNode } from 'react'
import { AppChip } from '@/components/common/AppChip'
import { AppTypography } from '@/components/common/AppTypography'

interface FeedHeaderProps {
  icon: ReactNode
  title: string
  subtitle: string
  /** Left out until it is known. */
  count?: number
  actions?: ReactNode
}

export function FeedHeader({ icon, title, subtitle, count, actions }: FeedHeaderProps) {
  return (
    <Stack
      direction="row"
      spacing={1.5}
      sx={{ alignItems: 'center', p: 2, borderBottom: 1, borderColor: 'divider' }}
    >
      {icon}
      <Box sx={{ flex: 1, minWidth: 0 }}>
        <Stack direction="row" sx={{ alignItems: 'center', flexWrap: 'wrap', columnGap: 1 }}>
          <AppTypography variant="h6" component="h2" sx={{ minWidth: 0, overflowWrap: 'anywhere' }}>
            {title}
          </AppTypography>
          {count !== undefined && <AppChip label={count} tone="blue" />}
        </Stack>
        <AppTypography variant="caption" component="p" color="text.secondary" sx={{ overflowWrap: 'anywhere' }}>
          {subtitle}
        </AppTypography>
      </Box>
      {actions}
    </Stack>
  )
}
