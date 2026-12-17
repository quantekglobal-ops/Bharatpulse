import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import type { ReactNode } from 'react'
import { AppChip } from '@/components/common/AppChip'
import { AppTypography } from '@/components/common/AppTypography'
import { feedHeaderStyles as styles } from '@/theme/styles'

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
    <Stack direction="row" spacing={1.5} sx={styles.root}>
      {icon}
      <Box sx={styles.body}>
        <Stack direction="row" sx={styles.titleRow}>
          <AppTypography variant="h6" component="h2" sx={styles.title}>
            {title}
          </AppTypography>
          {count !== undefined && <AppChip label={count} tone="blue" />}
        </Stack>
        <AppTypography variant="caption" component="p" color="text.secondary" sx={styles.subtitle}>
          {subtitle}
        </AppTypography>
      </Box>
      {actions}
    </Stack>
  )
}
