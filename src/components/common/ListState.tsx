import type { ReactNode } from 'react'
import { AppAlert } from './AppAlert'
import { AppButton } from './AppButton'
import { AppLoader } from './AppLoader'

interface ListStateProps {
  loading: boolean
  error: string | null
  /** Whether there is data to show yet. */
  ready: boolean
  onRetry: () => void
  /** What failed to load, e.g. "the categories". */
  what: string
  children: ReactNode
}

/** Loading, or why loading failed with a retry button, or the list once it is there. */
export function ListState({ loading, error, ready, onRetry, what, children }: ListStateProps) {
  return (
    <>
      {error && (
        <AppAlert
          severity="error"
          action={
            <AppButton variant="text" color="inherit" size="small" onClick={onRetry}>
              Try again
            </AppButton>
          }
        >
          {`Could not load ${what}. ${error}`}
        </AppAlert>
      )}
      {!ready && loading && <AppLoader label={`Loading ${what}…`} />}
      {ready && children}
    </>
  )
}
