export interface ExchangeRate {
  /** ISO currency code. */
  code: string
  name: string
  /** Rupees for one unit of the currency. */
  inr: number
}

/** Day of the sample rates below. */
export const EXCHANGE_RATES_DATE = '2026-12-09'

/**
 * Sample reference rates for the currency converter. USD is the spot rate in the Stock Market data; the others are
 * worked out from typical cross rates. Replace them with the API's rates; banks and exchangers add their margin.
 */
export const exchangeRates: ExchangeRate[] = [
  { code: 'INR', name: 'Indian Rupee', inr: 1 },
  { code: 'USD', name: 'US Dollar', inr: 92.68 },
  { code: 'EUR', name: 'Euro', inr: 107.51 },
  { code: 'GBP', name: 'British Pound', inr: 123.26 },
  { code: 'AED', name: 'UAE Dirham', inr: 25.24 },
  { code: 'SAR', name: 'Saudi Riyal', inr: 24.71 },
  { code: 'SGD', name: 'Singapore Dollar', inr: 71.84 },
  { code: 'AUD', name: 'Australian Dollar', inr: 61.17 },
  { code: 'CAD', name: 'Canadian Dollar', inr: 67.16 },
  { code: 'JPY', name: 'Japanese Yen', inr: 0.618 },
]
