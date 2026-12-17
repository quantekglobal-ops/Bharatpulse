import type { GovtSchemesRow } from '@/data/govtSchemes'
import type { Column } from '@/types/category'

export const columns: Column<GovtSchemesRow>[] = [
  { key: 'government', label: 'Government' },
  { key: 'schemeName', label: 'Scheme' },
  { key: 'benefit', label: 'Benefit', metric: 'Benefit' },
  { key: 'eligibility', label: 'Who Can Apply', metric: 'Who Can Apply' },
  { key: 'applyAt', label: 'Where to Apply', metric: 'Where to Apply' },
]
