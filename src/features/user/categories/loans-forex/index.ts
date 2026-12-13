import type { LoansForexRow } from '@/data/loansForex'
import { defineCategory } from '@/features/user/categories/defineCategory'
import { columns } from './columns'

export const loansForex = defineCategory<LoansForexRow>({
  slug: 'loans-forex',
  columns,
  filter: { kind: 'row', key: 'bankType' },
  heading: (row) => ({ eyebrow: 'Lowest starting rates', title: row.bankType }),
})
