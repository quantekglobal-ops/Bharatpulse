import type { VegetablePricesRow } from '@/data/vegetablePrices'
import type { Column } from '@/types/category'

export const columns: Column<VegetablePricesRow>[] = [
  { key: 'date', label: 'Date' },
  { key: 'state', label: 'State / Territory' },
  { key: 'onion', label: 'Onion (₹/Kg)', kind: 'rupee', metric: 'Onion' },
  { key: 'potato', label: 'Potato (₹/Kg)', kind: 'rupee', metric: 'Potato' },
  { key: 'tomato', label: 'Tomato (₹/Kg)', kind: 'rupee', metric: 'Tomato' },
  { key: 'cauliflower', label: 'Cauliflower (₹/Kg)', kind: 'rupee', metric: 'Cauliflower' },
  { key: 'beans', label: 'Beans (₹/Kg)', kind: 'rupee', metric: 'Beans' },
  { key: 'bitterGourd', label: 'Bitter Gourd (₹/Kg)', kind: 'rupee', metric: 'Bitter Gourd' },
]
