import Alert from '@mui/material/Alert'
import type { AlertProps } from '@mui/material/Alert'

export function AppAlert({ severity = 'info', variant = 'standard', ...props }: AlertProps) {
  return <Alert severity={severity} variant={variant} {...props} />
}
