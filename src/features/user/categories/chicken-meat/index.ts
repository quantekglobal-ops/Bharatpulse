import type { ChickenMeatRow } from '@/data/chickenMeat'
import { defineCategory } from '@/features/user/categories/defineCategory'
import { columns } from './columns'

export const chickenMeat = defineCategory<ChickenMeatRow>({
  slug: 'chicken-meat',
  columns,
  filter: { kind: 'row', key: 'item' },
  heading: (row) => ({ eyebrow: `${row.city}, ${row.state}`, title: `${row.item} · ${row.cut}` }),
})
