import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import type { ReactNode } from 'react'
import { AppTypography } from './AppTypography'

interface EmptyStateProps {
  title: string
  message: string
  action?: ReactNode
}

export function EmptyState({ title, message, action }: EmptyStateProps) {
  return (
    <Stack spacing={0.5} sx={{ alignItems: 'center', px: 3, py: 5, textAlign: 'center' }}>
      <AppTypography variant="h6" component="p">
        {title}
      </AppTypography>
      <AppTypography variant="body2" color="text.secondary" sx={{ maxWidth: 384 }}>
        {message}
      </AppTypography>
      {action && <Box sx={{ pt: 1.5 }}>{action}</Box>}
    </Stack>
  )
}
