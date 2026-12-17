import Stack from '@mui/material/Stack'
import { useState } from 'react'
import type { ReactNode } from 'react'
import { errorMessage } from '@/services/apiClient'
import { AppAlert } from './AppAlert'
import { AppButton } from './AppButton'
import { AppDialog } from './AppDialog'
import { AppTypography } from './AppTypography'

interface AppConfirmDialogProps {
  open: boolean
  title: string
  /** What will happen, in plain words. */
  message: ReactNode
  confirmLabel: string
  /** Red for actions that cannot be undone, such as deleting. */
  danger?: boolean
  onClose: () => void
  /** Runs the action. A thrown error is shown in the dialog, which stays open. */
  onConfirm: () => Promise<void>
}

/** Asks before an action, then runs it, showing progress and any error. Give it a new `key` each time it opens. */
export function AppConfirmDialog({ open, title, message, confirmLabel, danger = false, onClose, onConfirm }: AppConfirmDialogProps) {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const confirm = async () => {
    if (busy) return
    setBusy(true)
    setError(null)
    try {
      await onConfirm()
    } catch (caught) {
      setError(errorMessage(caught))
      setBusy(false)
    }
  }

  return (
    <AppDialog
      open={open}
      title={title}
      onClose={onClose}
      busy={busy}
      actions={
        <>
          <AppButton variant="text" onClick={onClose} disabled={busy} autoFocus>
            Cancel
          </AppButton>
          <AppButton color={danger ? 'error' : 'primary'} loading={busy} onClick={confirm}>
            {confirmLabel}
          </AppButton>
        </>
      }
    >
      <Stack spacing={2}>
        {error && (
          <AppAlert severity="error" role="alert">
            {error}
          </AppAlert>
        )}
        <AppTypography variant="body2">{message}</AppTypography>
      </Stack>
    </AppDialog>
  )
}
