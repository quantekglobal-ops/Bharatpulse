import type { RecordStatus } from './common'

/** The price, rate or value of one item of a sub category, e.g. 24K Gold in Gold, on one day. */
export interface PriceEntry {
  id: string
  subCategoryId: string
  /** What is priced, e.g. "24K Gold" or "Petrol". */
  itemName: string
  /** What the price is for, e.g. "g", "L" or "Kg". Empty for index values such as Sensex. */
  unit: string
  /** In rupees, or points for index values. */
  price: number
  /** Null for a price that holds across India. */
  stateId: string | null
  /** Null for a price that holds across the state. */
  cityId: string | null
  /** The day the price is for, as YYYY-MM-DD. */
  date: string
  status: RecordStatus
  /** ISO times. */
  createdAt: string
  updatedAt: string
}

/** What the Add and Edit forms send. */
export type PriceInput = Pick<PriceEntry, 'subCategoryId' | 'itemName' | 'unit' | 'price' | 'stateId' | 'cityId' | 'date' | 'status'>
