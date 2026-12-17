import CircularProgress from '@mui/material/CircularProgress'
import Stack from '@mui/material/Stack'
import { appLoaderStyles as styles } from '@/theme/styles'
import { sizes } from '@/theme/tokens'
import { AppTypography } from './AppTypography'

interface AppLoaderProps {
  label?: string
  /** Fills the whole screen, for loading a page before its frame is there. */
  fullScreen?: boolean
}

export function AppLoader({ label = 'Loading…', fullScreen = false }: AppLoaderProps) {
  return (
    <Stack role="status" spacing={1.5} sx={[styles.root, fullScreen && styles.fullScreen]}>
      <CircularProgress size={sizes.loader} aria-hidden />
      <AppTypography variant="body2" color="text.secondary">
        {label}
      </AppTypography>
    </Stack>
  )
}
