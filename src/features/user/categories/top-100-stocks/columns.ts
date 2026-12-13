import type { TopStocksRow } from '@/data/topStocks'
import type { Column } from '@/types/category'

export const columns: Column<TopStocksRow>[] = [
  { key: 'rank', label: 'Rank' },
  { key: 'index', label: 'Category / Index' },
  { key: 'company', label: 'Company Name' },
  { key: 'ticker', label: 'NSE Ticker / Sector', metric: 'NSE Ticker / Sector' },
  { key: 'price', label: 'Last Price (₹)', kind: 'rupee', metric: 'Last Price' },
  { key: 'change', label: 'Day Change (%)', kind: 'change', metric: 'Day Change (%)' },
  { key: 'volume', label: 'Volume / Notes', metric: 'Volume / Notes' },
]
