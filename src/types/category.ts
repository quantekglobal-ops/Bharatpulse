import type { SvgIconComponent } from '@mui/icons-material'
import type { ComponentType } from 'react'
import type { ToneName } from '@/theme/tones'

/** Categories whose records come from the news list. */
export const newsSlugs = ['entertainment', 'sports', 'events'] as const
export type NewsSlug = (typeof newsSlugs)[number]

export type CategorySlug =
  | NewsSlug
  | 'fuel-prices'
  | 'chicken-meat'
  | 'gold-silver'
  | 'grocery-rice'
  | 'vegetable-prices'
  | 'stock-market'
  | 'vehicle-prices'
  | 'panchangam'
  | 'loans-forex'
  | 'govt-jobs'
  | 'govt-schemes'

/** Any record: a stable id plus string fields. */
export type RecordRow = { id: string } & Record<string, string>

/** Rows of every category. */
export type MarketRows = Record<CategorySlug, RecordRow[]>

export type ColumnKind = 'text' | 'number' | 'rupee' | 'change'

export interface Column<Row = RecordRow> {
  key: Extract<keyof Row, string>
  /** Full heading, used in the desktop table. */
  label: string
  kind?: ColumnKind
  /** Short heading. When set, the column appears as a tile on the record card. */
  metric?: string
}

/**
 * Filter chips shown above a feed.
 * - `row`: keep only rows whose `key` equals the chosen option.
 * - `column`: keep every row, but show only the chosen price column.
 */
export type CategoryFilter<Row = RecordRow> =
  | { kind: 'row'; key: Extract<keyof Row, string>; options: string[] }
  | { kind: 'column'; options: Extract<keyof Row, string>[] }

export interface RecordCardProps<Row = RecordRow> {
  row: Row
}

/** How a category shows a record: a card of its own, or the standard card with this heading. */
export type RecordLayout<Row = RecordRow> =
  | { Card: ComponentType<RecordCardProps<Row>>; heading?: undefined }
  | { Card?: undefined; heading: (row: Row) => { eyebrow: string; title: string } }

/** Tools, such as a converter, shown in place of the records while their filter option is chosen. */
export type CategoryPanels = Partial<Record<string, ComponentType>>

export type Category<Row = RecordRow> = RecordLayout<Row> & {
  slug: CategorySlug
  title: string
  shortLabel: string
  subtitle: string
  tone: ToneName
  columns: Column<Row>[]
  filter?: CategoryFilter<Row>
  panels?: CategoryPanels
  Icon: SvgIconComponent
}
