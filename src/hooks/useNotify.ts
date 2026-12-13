import { useCallback } from 'react'
import { showNotification } from '@/store/notificationSlice'
import { useAppDispatch } from './useStore'

/** Shows a message in the app's snackbar. */
export function useNotify() {
  const dispatch = useAppDispatch()
  return useCallback(
    (message: string, severity: 'success' | 'error' | 'warning' | 'info' = 'success') =>
      dispatch(showNotification({ message, severity })),
    [dispatch],
  )
}
