import type { GovtSchemesRow } from '@/data/govtSchemes'
import { defineCategory } from '@/features/user/categories/defineCategory'
import { columns } from './columns'

export const govtSchemes = defineCategory<GovtSchemesRow>({
  slug: 'govt-schemes',
  columns,
  filter: { kind: 'row', key: 'level' },
  heading: (row) => ({ eyebrow: row.government, title: row.schemeName }),
})
