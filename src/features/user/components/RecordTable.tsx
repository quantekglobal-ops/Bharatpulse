import { AppTable } from '@/components/common/AppTable'
import type { Category, RecordRow } from '@/types/category'
import { formatValue } from '@/utils/format'
import { Highlight } from './Highlight'

const LONG_TEXT = 50

interface RecordTableProps {
  category: Category
  rows: RecordRow[]
  onlyColumn?: string
}

/** Wide-screen table; phones always get cards instead. */
export function RecordTable({ category, rows, onlyColumn }: RecordTableProps) {
  const columns = category.columns
    .filter((column) => !onlyColumn || !column.metric || column.key === onlyColumn)
    .map(({ key, label, kind }) => ({
      id: key,
      label,
      wrap: rows.some((row) => row[key].length >= LONG_TEXT),
      render: (row: RecordRow) => <Highlight text={formatValue(row[key], kind)} />,
    }))

  return (
    <AppTable
      label={category.title}
      columns={columns}
      rows={rows}
      getRowKey={(row) => row.id}
    />
  )
}
