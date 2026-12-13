import type { Category, RecordRow } from '@/types/category'
import { MarketCard } from './MarketCard'

interface RecordCardProps {
  category: Category
  row: RecordRow
  /** Set by a `column` filter: show just this metric. */
  onlyColumn?: string
}

/** One record of any category: the category's own card, or the standard price card. */
export function RecordCard({ category, row, onlyColumn }: RecordCardProps) {
  if (category.Card) return <category.Card row={row} />
  return <MarketCard row={row} {...category.heading(row)} columns={category.columns} onlyColumn={onlyColumn} />
}
