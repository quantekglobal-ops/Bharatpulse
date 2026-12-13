import type { GroceryRiceRow } from '@/data/groceryRice'
import type { Column } from '@/types/category'

export const columns: Column<GroceryRiceRow>[] = [
  { key: 'date', label: 'Date' },
  { key: 'location', label: 'State / City' },
  { key: 'category', label: 'Category', metric: 'Category' },
  { key: 'commodity', label: 'Commodity / Brand' },
  { key: 'unit', label: 'Unit', metric: 'Unit' },
  { key: 'rate', label: 'Retail Rate (₹)', kind: 'rupee', metric: 'Retail Rate' },
]
