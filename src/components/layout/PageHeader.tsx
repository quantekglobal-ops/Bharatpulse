import Stack from '@mui/material/Stack'
import type { ReactNode } from 'react'
import { AppTypography } from '@/components/common/AppTypography'
import { pageHeaderStyles as styles } from '@/theme/styles'

interface PageHeaderProps {
  title: string
  subtitle?: ReactNode
  /** Beside the title, e.g. a "Sample data" chip. */
  badge?: ReactNode
  /** Buttons on the right, below the title on phones. */
  actions?: ReactNode
}

/** The heading of a screen, with its main buttons. */
export function PageHeader({ title, subtitle, badge, actions }: PageHeaderProps) {
  return (
    <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={styles.root}>
      <div>
        <Stack direction="row" spacing={1} sx={styles.titleRow}>
          <AppTypography variant="h4" component="h1">
            {title}
          </AppTypography>
          {badge}
        </Stack>
        {subtitle && (
          <AppTypography variant="body2" color="text.secondary">
            {subtitle}
          </AppTypography>
        )}
      </div>
      {actions && (
        <Stack direction="row" spacing={1} sx={styles.actions}>
          {actions}
        </Stack>
      )}
    </Stack>
  )
}
