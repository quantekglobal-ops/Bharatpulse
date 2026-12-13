import Snackbar from '@mui/material/Snackbar'
import type { AlertProps } from '@mui/material/Alert'
import { AppAlert } from './AppAlert'

interface AppSnackbarProps {
  open: boolean
  message: string
  severity?: AlertProps['severity']
  duration?: number
  onClose: () => void
}

export function AppSnackbar({
  open,
  message,
  severity = 'success',
  duration = 2600,
  onClose,
}: AppSnackbarProps) {
  return (
    <Snackbar
      open={open}
      autoHideDuration={duration}
      onClose={(_, reason) => reason !== 'clickaway' && onClose()}
      anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
    >
      <AppAlert severity={severity} variant="filled" role="status">
        {message}
      </AppAlert>
    </Snackbar>
  )
}
