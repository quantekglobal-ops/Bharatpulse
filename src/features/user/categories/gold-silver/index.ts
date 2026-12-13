import type { GoldSilverRow } from '@/data/goldSilver'
import { defineCategory } from '@/features/user/categories/defineCategory'
import { columns } from './columns'

export const goldSilver = defineCategory<GoldSilverRow>({
  slug: 'gold-silver',
  columns,
  filter: { kind: 'row', key: 'metal' },
  heading: (row) => ({ eyebrow: row.benchmark, title: `${row.metal} · ${row.purity}` }),
})
