import type { StockMarketRow } from '@/data/stockMarket'
import type { Column } from '@/types/category'

export const columns: Column<StockMarketRow>[] = [
  { key: 'date', label: 'Date' },
  { key: 'exchange', label: 'Exchange / Market' },
  { key: 'indicator', label: 'Index / Indicator' },
  { key: 'close', label: 'Closing Value', kind: 'number', metric: 'Closing Value' },
  { key: 'change', label: 'Day Change', kind: 'change', metric: 'Day Change' },
  { key: 'changePercent', label: 'Change (%)', kind: 'change', metric: 'Change (%)' },
]
