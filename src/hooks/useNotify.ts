import { useContext } from 'react'
import { NotificationContext } from '@/features/notifications/notificationContext'

/** `notify(message, severity?)` shows a short message at the top of the screen. */
export function useNotify() {
  const notify = useContext(NotificationContext)
  if (!notify) throw new Error('useNotify must be used inside NotificationProvider.')
  return notify
}
