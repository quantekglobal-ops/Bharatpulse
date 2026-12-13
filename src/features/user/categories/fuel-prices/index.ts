import type { FuelGasRow } from '@/data/fuelGas'
import { defineCategory } from '@/features/user/categories/defineCategory'
import { columns } from './columns'

/** Fuel & Gas: pump fuels and LPG cylinders. */
export const fuelGas = defineCategory<FuelGasRow>({
  slug: 'fuel-prices',
  columns,
  filter: { kind: 'column' },
  heading: (row) => ({ eyebrow: row.state, title: row.city }),
})
