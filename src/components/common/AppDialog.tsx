import Dialog from '@mui/material/Dialog'
import DialogActions from '@mui/material/DialogActions'
import DialogContent from '@mui/material/DialogContent'
import DialogTitle from '@mui/material/DialogTitle'
import { useId } from 'react'
import type { ReactNode } from 'react'
import { AppButton } from './AppButton'

interface AppDialogProps {
  open: boolean
  title: string
  onClose: () => void
  children: ReactNode
  /** Replaces the default Close button. */
  actions?: ReactNode
}

export function AppDialog({ open, title, onClose, children, actions }: AppDialogProps) {
  const titleId = useId()
  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="xs" aria-labelledby={titleId}>
      <DialogTitle id={titleId}>{title}</DialogTitle>
      <DialogContent>{children}</DialogContent>
      <DialogActions>
        {actions ?? (
          <AppButton variant="text" onClick={onClose}>
            Close
          </AppButton>
        )}
      </DialogActions>
    </Dialog>
  )
}
