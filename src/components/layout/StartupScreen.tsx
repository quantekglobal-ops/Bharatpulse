import CircularProgress from '@mui/material/CircularProgress'
import Stack from '@mui/material/Stack'
import { AppButton } from '@/components/common/AppButton'
import { EmptyState } from '@/components/common/EmptyState'
import { startupScreenStyles as styles } from '@/theme/styles'

/** Shown while the app data loads. */
export function StartupScreen({ failed = false }: { failed?: boolean }) {
  return (
    <Stack sx={styles.root}>
      {failed ? (
        <EmptyState
          title="This page could not be loaded"
          message="Check your connection and try again."
          action={<AppButton onClick={() => window.location.reload()}>Reload</AppButton>}
        />
      ) : (
        <CircularProgress aria-label="Loading…" />
      )}
    </Stack>
  )
}
