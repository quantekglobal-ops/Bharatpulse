import { useCallback, useState } from 'react'
import type { ReactNode } from 'react'
import { AppSnackbar } from '@/components/common/AppSnackbar'
import { NotificationContext } from './notificationContext'
import type { NotifySeverity } from './notificationContext'

interface Message {
  /** Tells two equal messages in a row apart, so the second shows too. */
  key: number
  text: string
  severity: NotifySeverity
}

/** One snackbar for the whole panel. A new message replaces the one on screen. */
export function NotificationProvider({ children }: { children: ReactNode }) {
  const [message, setMessage] = useState<Message | null>(null)
  const [open, setOpen] = useState(false)

  const notify = useCallback((text: string, severity: NotifySeverity = 'success') => {
    setMessage({ key: Date.now(), text, severity })
    setOpen(true)
  }, [])

  return (
    <NotificationContext.Provider value={notify}>
      {children}
      {message && (
        <AppSnackbar
          key={message.key}
          open={open}
          message={message.text}
          severity={message.severity}
          onClose={() => setOpen(false)}
        />
      )}
    </NotificationContext.Provider>
  )
}
