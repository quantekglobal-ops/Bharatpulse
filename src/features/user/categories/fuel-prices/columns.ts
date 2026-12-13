import type { FuelGasRow } from '@/data/fuelGas'
import type { Column } from '@/types/category'

export const columns: Column<FuelGasRow>[] = [
  { key: 'date', label: 'Date' },
  { key: 'state', label: 'State / UT' },
  { key: 'city', label: 'City' },
  { key: 'petrol', label: 'Petrol (₹/L)', kind: 'rupee', metric: 'Petrol' },
  { key: 'diesel', label: 'Diesel (₹/L)', kind: 'rupee', metric: 'Diesel' },
  { key: 'cng', label: 'CNG (₹/Kg)', kind: 'rupee', metric: 'CNG' },
  { key: 'autoLpg', label: 'Auto LPG (₹/L)', kind: 'rupee', metric: 'Auto LPG' },
  { key: 'domestic', label: 'Domestic LPG 14.2 Kg (₹)', kind: 'rupee', metric: 'Domestic LPG 14.2 Kg' },
  { key: 'commercial', label: 'Commercial LPG 19 Kg (₹)', kind: 'rupee', metric: 'Commercial LPG 19 Kg' },
]
