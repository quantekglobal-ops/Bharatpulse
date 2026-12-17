import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import type { ReactNode } from 'react'
import { emptyStateStyles as styles } from '@/theme/styles'
import { AppTypography } from './AppTypography'

interface EmptyStateProps {
  title: string
  message: string
  action?: ReactNode
}

export function EmptyState({ title, message, action }: EmptyStateProps) {
  return (
    <Stack spacing={0.5} sx={styles.root}>
      <AppTypography variant="h6" component="p">
        {title}
      </AppTypography>
      <AppTypography variant="body2" color="text.secondary" sx={styles.message}>
        {message}
      </AppTypography>
      {action && <Box sx={styles.action}>{action}</Box>}
    </Stack>
  )
}
