import { useDeferredValue, useMemo, useState } from 'react'
import type { RecordStatus } from '@/interfaces/common'

export type StatusFilter = RecordStatus | 'all'

/**
 * Search text and a status filter for a list. `searchText` gives the words a row is found by, e.g. its name and email.
 * It must be stable: a module function or a useCallback.
 */
export function useRecordFilters<Row extends { status: RecordStatus }>(
  rows: Row[] | null,
  searchText: (row: Row) => string,
) {
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState<StatusFilter>('all')
  // Typing stays quick on long lists.
  const query = useDeferredValue(search.trim().toLowerCase())

  const filtered = useMemo(
    () =>
      (rows ?? []).filter(
        (row) => (status === 'all' || row.status === status) && (!query || searchText(row).toLowerCase().includes(query)),
      ),
    [rows, status, query, searchText],
  )

  const isFiltered = query !== '' || status !== 'all'
  return { search, setSearch, status, setStatus, filtered, isFiltered }
}
