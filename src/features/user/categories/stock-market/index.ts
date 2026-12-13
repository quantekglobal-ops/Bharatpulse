import type { StockMarketRow } from '@/data/stockMarket'
import { defineCategory } from '@/features/user/categories/defineCategory'
import { columns } from './columns'

export const stockMarket = defineCategory<StockMarketRow>({
  slug: 'stock-market',
  columns,
  heading: (row) => ({ eyebrow: row.exchange, title: row.indicator }),
})
