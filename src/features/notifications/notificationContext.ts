import type { AlertProps } from '@mui/material/Alert'
import { createContext } from 'react'

export type NotifySeverity = NonNullable<AlertProps['severity']>

/** Shows a short message at the top of the screen, e.g. "Category added." */
export type Notify = (message: string, severity?: NotifySeverity) => void

export const NotificationContext = createContext<Notify | null>(null)
