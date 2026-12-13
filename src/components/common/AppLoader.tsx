import CircularProgress from '@mui/material/CircularProgress'
import Stack from '@mui/material/Stack'
import { AppTypography } from './AppTypography'

export function AppLoader({ label }: { label?: string }) {
  return (
    <Stack role="status" spacing={1.5} sx={{ alignItems: 'center', px: 3, py: 8 }}>
      <CircularProgress size={34} aria-hidden />
      <AppTypography variant="body2" color="text.secondary">
        {label ?? 'Loading…'}
      </AppTypography>
    </Stack>
  )
}
