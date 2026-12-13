import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

interface Notification {
  message: string
  severity: 'success' | 'error' | 'warning' | 'info'
}

interface NotificationState {
  /** Changes with every message, so a repeat restarts the timer. */
  id: number
  open: boolean
  current: Notification | null
}

const initialState: NotificationState = { id: 0, open: false, current: null }

const notificationSlice = createSlice({
  name: 'notification',
  initialState,
  reducers: {
    showNotification(state, action: PayloadAction<Notification>) {
      state.id += 1
      state.open = true
      state.current = action.payload
    },
    hideNotification(state) {
      state.open = false
    },
  },
})

export const { showNotification, hideNotification } = notificationSlice.actions
export default notificationSlice.reducer
