import type { LoansForexRow } from '@/data/loansForex'
import type { Column } from '@/types/category'

export const columns: Column<LoansForexRow>[] = [
  { key: 'date', label: 'Date' },
  { key: 'bankType', label: 'Bank Type' },
  { key: 'bank', label: 'Bank' },
  { key: 'homeLoan', label: 'Home Loan (p.a.)', metric: 'Home Loan' },
  { key: 'personalLoan', label: 'Personal Loan (p.a.)', metric: 'Personal Loan' },
  { key: 'vehicleLoan', label: 'Vehicle Loan (p.a.)', metric: 'Vehicle Loan' },
  { key: 'source', label: 'Source', metric: 'Source' },
]
