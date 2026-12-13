import type { GroceryRiceRow } from '@/data/groceryRice'
import { defineCategory } from '@/features/user/categories/defineCategory'
import { columns } from './columns'

export const groceryRice = defineCategory<GroceryRiceRow>({
  slug: 'grocery-rice',
  columns,
  filter: { kind: 'row', key: 'category' },
  heading: (row) => ({ eyebrow: row.location, title: row.commodity }),
})
