import type { VegetablePricesRow } from '@/data/vegetablePrices'
import { defineCategory } from '@/features/user/categories/defineCategory'
import { columns } from './columns'

export const vegetablePrices = defineCategory<VegetablePricesRow>({
  slug: 'vegetable-prices',
  columns,
  filter: { kind: 'column' },
  heading: (row) => ({ eyebrow: 'Rates per Kg', title: row.state }),
})
