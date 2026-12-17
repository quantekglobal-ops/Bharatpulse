import type { LoansForexRow } from '@/data/loansForex'
import { CurrencyConverter } from '@/features/calculator/components/CurrencyConverter'
import { defineCategory } from '@/features/user/categories/defineCategory'
import { columns } from './columns'

export const loansForex = defineCategory<LoansForexRow>({
  slug: 'loans-forex',
  columns,
  filter: { kind: 'row', key: 'bankType' },
  panels: { Conversion: CurrencyConverter },
  heading: (row) => ({ eyebrow: row.bankType, title: row.bank }),
})
