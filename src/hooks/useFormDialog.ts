import { useCallback, useState } from 'react'

/**
 * Opens an Add or Edit popup. `key` changes on every opening: put it on the dialog, so its form starts afresh.
 * `editing` stays while the popup closes, so its title does not change during the animation.
 */
export function useFormDialog<Row>() {
  const [state, setState] = useState<{ open: boolean; editing: Row | null; key: number }>({
    open: false,
    editing: null,
    key: 0,
  })

  const openAdd = useCallback(() => setState((current) => ({ open: true, editing: null, key: current.key + 1 })), [])
  const openEdit = useCallback((row: Row) => setState((current) => ({ open: true, editing: row, key: current.key + 1 })), [])
  const close = useCallback(() => setState((current) => ({ ...current, open: false })), [])

  return { ...state, openAdd, openEdit, close }
}
