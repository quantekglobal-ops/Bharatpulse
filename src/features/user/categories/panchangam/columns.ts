import type { PanchangamRow } from '@/data/panchangam'
import type { Column } from '@/types/category'

export const columns: Column<PanchangamRow>[] = [
  { key: 'date', label: 'Date' },
  { key: 'day', label: 'Day' },
  { key: 'location', label: 'Reference Location' },
  { key: 'attribute', label: 'Attribute' },
  { key: 'details', label: 'Details & Timings (IST)' },
]
