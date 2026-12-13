import type { Column } from '@/types/category'
import type { NewsRow } from '@/types/news'

export const columns: Column<NewsRow>[] = [
  { key: 'rank', label: 'Rank' },
  { key: 'topic', label: 'Category' },
  { key: 'date', label: 'Date' },
  { key: 'source', label: 'Source' },
  { key: 'headline', label: 'Headline' },
  { key: 'details', label: 'Key Details' },
]
