import type { VehiclePricesRow } from '@/data/vehiclePrices'
import { defineCategory } from '@/features/user/categories/defineCategory'
import { columns } from './columns'

export const vehiclePrices = defineCategory<VehiclePricesRow>({
  slug: 'vehicle-prices',
  columns,
  filter: { kind: 'row', key: 'fuelType' },
  heading: (row) => ({ eyebrow: row.segment, title: row.model }),
})
