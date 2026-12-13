import { AppSnackbar } from '@/components/common/AppSnackbar'
import { useAppDispatch, useAppSelector } from '@/hooks/useStore'
import { hideNotification } from '@/store/notificationSlice'

/** Shows messages sent with the `useNotify` hook. */
export function NotificationHost() {
  const { id, open, current } = useAppSelector((state) => state.notification)
  const dispatch = useAppDispatch()
  if (!current) return null

  return (
    <AppSnackbar
      key={id}
      open={open}
      message={current.message}
      severity={current.severity}
      onClose={() => dispatch(hideNotification())}
    />
  )
}
