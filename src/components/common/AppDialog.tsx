import CloseIcon from '@mui/icons-material/Close'
import Box from '@mui/material/Box'
import Dialog from '@mui/material/Dialog'
import type { DialogProps } from '@mui/material/Dialog'
import DialogActions from '@mui/material/DialogActions'
import DialogContent from '@mui/material/DialogContent'
import DialogTitle from '@mui/material/DialogTitle'
import { useId } from 'react'
import type { FormEvent, ReactNode } from 'react'
import { appDialogStyles as styles } from '@/theme/styles'
import { AppButton } from './AppButton'
import { AppIconButton } from './AppIconButton'

interface AppDialogProps {
  open: boolean
  title: string
  onClose: () => void
  children: ReactNode
  /** Replaces the default Close button. */
  actions?: ReactNode
  /** Makes the dialog a form: Enter and a submit button in `actions` call this. */
  onSubmit?: (event: FormEvent<HTMLFormElement>) => void
  /** Stops the dialog closing, e.g. while it saves. */
  busy?: boolean
  maxWidth?: DialogProps['maxWidth']
}

/** A popup with a title, content and buttons. */
export function AppDialog({ open, title, onClose, children, actions, onSubmit, busy = false, maxWidth = 'xs' }: AppDialogProps) {
  const titleId = useId()
  const close = () => {
    if (!busy) onClose()
  }
  return (
    <Dialog open={open} onClose={close} fullWidth maxWidth={maxWidth} aria-labelledby={titleId}>
      {/* As a form, its fields and buttons are inside it, so Enter submits. */}
      <Box
        component={onSubmit ? 'form' : 'div'}
        noValidate={onSubmit ? true : undefined}
        onSubmit={
          onSubmit &&
          ((event: FormEvent<HTMLFormElement>) => {
            event.preventDefault()
            onSubmit(event)
          })
        }
        sx={styles.body}
      >
        <DialogTitle id={titleId} sx={styles.title}>
          {title}
          <AppIconButton label="Close" onClick={close} disabled={busy} sx={styles.close}>
            <CloseIcon />
          </AppIconButton>
        </DialogTitle>
        <DialogContent dividers>{children}</DialogContent>
        <DialogActions sx={styles.actions}>
          {actions ?? (
            <AppButton variant="text" onClick={close}>
              Close
            </AppButton>
          )}
        </DialogActions>
      </Box>
    </Dialog>
  )
}
