import CircularProgress from '@mui/material/CircularProgress'
import Stack from '@mui/material/Stack'
import { appLoaderStyles as styles } from '@/theme/styles'
import { sizes } from '@/theme/tokens'
import { AppTypography } from './AppTypography'

export function AppLoader({ label }: { label?: string }) {
  return (
    <Stack role="status" spacing={1.5} sx={styles.root}>
      <CircularProgress size={sizes.loader} aria-hidden />
      <AppTypography variant="body2" color="text.secondary">
        {label ?? 'Loading…'}
      </AppTypography>
    </Stack>
  )
}
