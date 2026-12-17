import { useCallback, useState } from 'react'
import type { Dispatch, SetStateAction } from 'react'
import type { RecordStatus } from '@/interfaces/common'
import { errorMessage } from '@/services/apiClient'
import { useNotify } from './useNotify'

interface StatusRecord {
  id: string
  status: RecordStatus
}

const nameField = (row: object) => ('name' in row && typeof row.name === 'string' ? row.name : '')

/**
 * Turns a record on or off: saves the new status, puts the saved record in the list and says what happened.
 * `pending` holds the ids being saved, so their switches can wait.
 */
export function useStatusChange<Row extends StatusRecord>(
  save: (id: string, status: RecordStatus) => Promise<Row>,
  setRows: Dispatch<SetStateAction<Row[] | null>>,
  /** What a record is called in messages, e.g. "Category". */
  noun: string,
  /** How a record is named in messages. Defaults to its `name`. Must be stable: a module function. */
  nameOf: (row: Row) => string = nameField,
) {
  const notify = useNotify()
  const [pending, setPending] = useState<ReadonlySet<string>>(new Set())

  const changeStatus = useCallback(
    async (row: Row, status: RecordStatus) => {
      setPending((current) => new Set(current).add(row.id))
      try {
        const saved = await save(row.id, status)
        setRows((rows) => rows?.map((item) => (item.id === saved.id ? saved : item)) ?? rows)
        notify(`${noun} "${nameOf(saved)}" is now ${status === 'active' ? 'active' : 'inactive'}.`)
      } catch (error) {
        notify(`The status of "${nameOf(row)}" could not be changed. ${errorMessage(error)}`, 'error')
      } finally {
        setPending((current) => {
          const next = new Set(current)
          next.delete(row.id)
          return next
        })
      }
    },
    [save, setRows, noun, nameOf, notify],
  )

  return { changeStatus, pending }
}
