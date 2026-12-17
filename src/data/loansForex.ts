export type LoansForexRow = {
  id: string
  date: string
  /** `Public Banks` or `Private Banks`, the sub category filter. */
  bankType: string
  bank: string
  homeLoan: string
  personalLoan: string
  vehicleLoan: string
  source: string
}

/**
 * Starting rates per year. The public banks are listed by name with sample rates: replace them with each bank's
 * published rates. The private banks row is the lowest published starting rate among the major private banks,
 * from comparison sites. Vehicle loan rates are from before the revisions that followed the RBI's December 4 rate
 * hike.
 */
export const loansForexRows: LoansForexRow[] = [
  { id: 'loans-forex-sbi', date: '2026-12-11', bankType: 'Public Banks', bank: 'State Bank of India', homeLoan: 'From 7.50%', personalLoan: 'From 10.30%', vehicleLoan: 'From 8.75%', source: 'Sample rate' },
  { id: 'loans-forex-bob', date: '2026-12-11', bankType: 'Public Banks', bank: 'Bank of Baroda', homeLoan: 'From 7.45%', personalLoan: 'From 10.40%', vehicleLoan: 'From 8.65%', source: 'Sample rate' },
  { id: 'loans-forex-pnb', date: '2026-12-11', bankType: 'Public Banks', bank: 'Punjab National Bank', homeLoan: 'From 7.45%', personalLoan: 'From 10.40%', vehicleLoan: 'From 8.55%', source: 'Sample rate' },
  { id: 'loans-forex-canara', date: '2026-12-11', bankType: 'Public Banks', bank: 'Canara Bank', homeLoan: 'From 7.40%', personalLoan: 'From 10.20%', vehicleLoan: 'From 8.70%', source: 'Sample rate' },
  { id: 'loans-forex-union', date: '2026-12-11', bankType: 'Public Banks', bank: 'Union Bank of India', homeLoan: 'From 7.35%', personalLoan: 'From 10.75%', vehicleLoan: 'From 8.70%', source: 'Sample rate' },
  { id: 'loans-forex-boi', date: '2026-12-11', bankType: 'Public Banks', bank: 'Bank of India', homeLoan: 'From 7.35%', personalLoan: 'From 10.85%', vehicleLoan: 'From 8.85%', source: 'Sample rate' },
  { id: 'loans-forex-indian', date: '2026-12-11', bankType: 'Public Banks', bank: 'Indian Bank', homeLoan: 'From 7.25%', personalLoan: 'From 9.95%', vehicleLoan: 'From 8.75%', source: 'Sample rate' },
  { id: 'loans-forex-private', date: '2026-12-11', bankType: 'Private Banks', bank: 'Major private banks', homeLoan: 'From 7.90%', personalLoan: 'From 9.95%', vehicleLoan: 'From 8.40%', source: 'Propvate, Paisabazaar, Upstox' },
]
