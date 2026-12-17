import { useCallback, useEffect, useState } from 'react'
import type { Dispatch, SetStateAction } from 'react'
import { errorMessage } from '@/services/apiClient'

interface AsyncState<T> {
  data: T | null
  error: string | null
  loading: boolean
}

export interface AsyncData<T> extends AsyncState<T> {
  /** Loads again, keeping the current data on screen meanwhile. */
  reload: () => void
  /** Changes the loaded data in place, e.g. after a save, without loading again. */
  setData: Dispatch<SetStateAction<T | null>>
}

/**
 * Loads data with `load` when the component mounts, and again on `reload`.
 * A newer load cancels one still on its way. `load` must be stable: a module function or a useCallback.
 */
export function useAsyncData<T>(load: (signal: AbortSignal) => Promise<T>): AsyncData<T> {
  const [state, setState] = useState<AsyncState<T>>({ data: null, error: null, loading: true })
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    load(controller.signal)
      .then((data) => {
        if (!controller.signal.aborted) setState({ data, error: null, loading: false })
      })
      .catch((error: unknown) => {
        if (controller.signal.aborted) return
        setState((current) => ({ ...current, error: errorMessage(error), loading: false }))
      })
    return () => controller.abort()
  }, [load, attempt])

  const reload = useCallback(() => {
    setState((current) => ({ ...current, error: null, loading: true }))
    setAttempt((count) => count + 1)
  }, [])

  const setData = useCallback<Dispatch<SetStateAction<T | null>>>((next) => {
    setState((current) => ({
      ...current,
      data: typeof next === 'function' ? (next as (previous: T | null) => T | null)(current.data) : next,
    }))
  }, [])

  return { ...state, reload, setData }
}
