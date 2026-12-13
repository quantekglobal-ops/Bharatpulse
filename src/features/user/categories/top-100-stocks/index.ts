import type { TopStocksRow } from '@/data/topStocks'
import { defineCategory } from '@/features/user/categories/defineCategory'
import { columns } from './columns'

export const topStocks = defineCategory<TopStocksRow>({
  slug: 'top-100-stocks',
  columns,
  filter: { kind: 'row', key: 'index' },
  heading: (row) => ({ eyebrow: `#${row.rank} • ${row.index}`, title: row.company }),
})
