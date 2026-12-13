import type { VehiclePricesRow } from '@/data/vehiclePrices'
import type { Column } from '@/types/category'

export const columns: Column<VehiclePricesRow>[] = [
  { key: 'date', label: 'Date' },
  { key: 'segment', label: 'Segment' },
  { key: 'model', label: 'Brand & Model' },
  { key: 'fuelType', label: 'Fuel / Powertrain', metric: 'Fuel / Powertrain' },
  { key: 'price', label: 'Ex-Showroom Price (₹)', kind: 'rupee', metric: 'Ex-Showroom Price' },
]
