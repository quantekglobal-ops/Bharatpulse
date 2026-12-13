import type { PanchangamRow } from '@/data/panchangam'
import { defineCategory } from '@/features/user/categories/defineCategory'
import { columns } from './columns'
import { PanchangamCard } from './PanchangamCard'

export const panchangam = defineCategory<PanchangamRow>({
  slug: 'panchangam',
  columns,
  Card: PanchangamCard,
})
