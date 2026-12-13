import type { SvgIconComponent } from '@mui/icons-material'
import type { ToneName } from '@/theme/tones'

export interface RateCategory {
  slug: string
  title: string
  shortTitle: string
  Icon: SvgIconComponent
  tone: ToneName
  /** `national` rates are the same everywhere, so they have no state or city pages. */
  scope: 'local' | 'national'
  /** Screen opened from the Home page. */
  landing: 'states' | 'trends'
}

export interface Product {
  id: string
  category: string
  /** Tab the product appears under, e.g. "Mutton". */
  group: string
  name: string
  /** Empty for index values, which are also shown without a rupee sign. */
  unit: string
  /** Used by the sample data for items it does not know. */
  samplePrice?: number
}

export interface City {
  id: string
  name: string
  latitude?: number
  longitude?: number
}

export interface State {
  id: string
  name: string
  /** The first city is the state's reference city. */
  cities: City[]
}

export interface RateQuote {
  productId: string
  price: number
  /** Difference from the previous day. */
  change: number
}

export interface CityRate extends RateQuote {
  cityId: string
}

export interface StateRates {
  average: RateQuote
  cities: CityRate[]
  updatedAt: string
}

export interface PlaceQuotes {
  quotes: RateQuote[]
  updatedAt: string
}

export interface RatePoint {
  date: string
  price: number
}
