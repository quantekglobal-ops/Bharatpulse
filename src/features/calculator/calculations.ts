export interface GstResult {
  /** Price before tax. */
  net: number
  gst: number
  total: number
}

/** `add`: the amount is before tax. `remove`: the amount already includes tax. */
export type GstMode = 'add' | 'remove'

export function calculateGst(amount: number, ratePercent: number, mode: GstMode): GstResult {
  const factor = 1 + ratePercent / 100
  const net = mode === 'add' ? amount : amount / factor
  const total = mode === 'add' ? amount * factor : amount
  return { net, gst: total - net, total }
}

export interface EmiResult {
  emi: number
  interest: number
  total: number
}

/** Equal monthly payments on a reducing balance, the method banks use. */
export function calculateEmi(loan: number, yearlyRatePercent: number, months: number): EmiResult {
  const monthlyRate = yearlyRatePercent / 12 / 100
  const emi =
    monthlyRate === 0 ? loan / months : (loan * monthlyRate) / (1 - (1 + monthlyRate) ** -months)
  const total = emi * months
  return { emi, interest: total - loan, total }
}

/** Reads a typed number such as "1,00,000". undefined: not a number in the range. */
export function parseNumber(text: string, min: number, max: number): number | undefined {
  const cleaned = text.replace(/[,\s]/g, '')
  if (!/^-?(\d+\.?\d*|\.\d+)$/.test(cleaned)) return undefined
  const value = Number(cleaned)
  return value >= min && value <= max ? value : undefined
}
