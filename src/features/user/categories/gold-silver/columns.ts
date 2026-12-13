import type { GoldSilverRow } from '@/data/goldSilver'
import type { Column } from '@/types/category'

export const columns: Column<GoldSilverRow>[] = [
  { key: 'date', label: 'Date' },
  { key: 'benchmark', label: 'Region / Benchmark' },
  { key: 'metal', label: 'Metal' },
  { key: 'purity', label: 'Purity / Hallmark' },
  { key: 'unit', label: 'Unit', metric: 'Unit' },
  { key: 'rate', label: 'Rate (₹)', kind: 'rupee', metric: 'Rate' },
]
