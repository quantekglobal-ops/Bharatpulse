import Stack from '@mui/material/Stack'
import type { ReactNode } from 'react'
import type { StatusFilter } from '@/hooks/useRecordFilters'
import { recordFiltersStyles as styles } from '@/theme/styles'
import { AppSearchField } from './AppSearchField'
import { AppSelect } from './AppSelect'
import { AppTypography } from './AppTypography'

const statusOptions: { value: StatusFilter; label: string }[] = [
  { value: 'all', label: 'All statuses' },
  { value: 'active', label: 'Active' },
  { value: 'inactive', label: 'Inactive' },
]

interface RecordFiltersProps {
  searchLabel: string
  search: string
  onSearchChange: (value: string) => void
  status: StatusFilter
  onStatusChange: (value: StatusFilter) => void
  /** More filters, e.g. a category list, between the search and the status. */
  children?: ReactNode
  /** Rows shown, and in all. */
  shown: number
  total: number
  /** Said in place of "Showing N of M", e.g. when the API filters and only knows how many match. */
  summary?: string
}

/** Search box and status filter above a list, with how many rows are shown. */
export function RecordFilters({
  searchLabel,
  search,
  onSearchChange,
  status,
  onStatusChange,
  children,
  shown,
  total,
  summary,
}: RecordFiltersProps) {
  return (
    <Stack spacing={1.5} sx={styles.root}>
      <Stack direction={{ xs: 'column', md: 'row' }} spacing={1.5}>
        <AppSearchField label={searchLabel} value={search} onChange={onSearchChange} sx={styles.search} />
        {children}
        <AppSelect
          label="Status"
          size="small"
          value={status}
          options={statusOptions}
          onChange={(value) => onStatusChange(value as StatusFilter)}
          sx={styles.select}
        />
      </Stack>
      <AppTypography variant="caption" color="text.secondary" role="status">
        {summary ?? (shown === total ? `${total} in all` : `Showing ${shown} of ${total}`)}
      </AppTypography>
    </Stack>
  )
}
