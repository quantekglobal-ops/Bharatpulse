import type { ChickenMeatRow } from '@/data/chickenMeat'
import type { Column } from '@/types/category'

export const columns: Column<ChickenMeatRow>[] = [
  { key: 'date', label: 'Date' },
  { key: 'state', label: 'State' },
  { key: 'city', label: 'City' },
  { key: 'item', label: 'Item' },
  { key: 'cut', label: 'Cut / Variety' },
  { key: 'unit', label: 'Unit', metric: 'Unit' },
  { key: 'rate', label: 'Market Rate (₹)', kind: 'rupee', metric: 'Market Rate' },
]
