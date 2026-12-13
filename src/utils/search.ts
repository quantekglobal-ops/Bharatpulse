import type { Category, RecordRow } from '@/types/category'

/** Lower-cases and drops separators so "1,30,490" and "₹130490" both match. */
const normalise = (text: string) =>
  text
    .toLowerCase()
    .replace(/(\d),(?=\d)/g, '$1')
    .replace(/₹/g, '')

/** Rows of a category that match the query, or every row if its name matches. */
export function searchRows(category: Category, rows: RecordRow[], query: string): RecordRow[] {
  const needle = normalise(query.trim())
  if (!needle || normalise(category.title).includes(needle)) return rows
  return rows.filter((row) =>
    category.columns.some((column) => normalise(row[column.key]).includes(needle)),
  )
}
