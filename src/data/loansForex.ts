export type LoansForexRow = {
  id: string
  date: string
  bankType: string
  homeLoan: string
  personalLoan: string
  vehicleLoan: string
  source: string
}

/**
 * Lowest published starting rates per year among the major banks of each type, from comparison sites.
 * Vehicle loan rates are from before the revisions that followed the RBI's December 4 rate hike.
 */
export const loansForexRows: LoansForexRow[] = [
  { id: 'loans-forex-public', date: '2026-12-11', bankType: 'Public Banks', homeLoan: 'From 7.25%', personalLoan: 'From 9.95%', vehicleLoan: 'From 8.55%', source: 'Urbanmoney, Paisabazaar, Upstox' },
  { id: 'loans-forex-private', date: '2026-12-11', bankType: 'Private Banks', homeLoan: 'From 7.90%', personalLoan: 'From 9.95%', vehicleLoan: 'From 8.40%', source: 'Propvate, Paisabazaar, Upstox' },
]
