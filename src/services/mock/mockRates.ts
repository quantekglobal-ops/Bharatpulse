import dayjs from 'dayjs'
import { DATE_FORMAT, LATEST_DATE } from '@/constants/app'
import { findCity, findState } from '@/constants/locations'
import { products } from '@/constants/products'
import { findRateCategory } from '@/constants/rateCategories'
import type {
  PlaceQuotes,
  Product,
  RatePoint,
  RateQuote,
  StateRates,
} from '@/interfaces/rates'
import type { HistoryParams, QuotesParams, StateRatesParams } from '@/services/rateService'
import { basePrices } from './basePrices'
import type { BasePrice } from './basePrices'

/*
 * SAMPLE DATA. The latest price in each state's reference city comes from basePrices.ts.
 * Other cities and earlier days are generated: believable and repeatable, but not real.
 */

/** `spread`: how much cities differ. `volatility`: how much prices move over time. */
const behaviour: Record<string, { spread: number; volatility: number }> = {
  'fuel-prices': { spread: 0.012, volatility: 0.003 },
  'chicken-meat': { spread: 0.08, volatility: 0.05 },
  'gold-silver': { spread: 0.002, volatility: 0.012 },
  'grocery-rice': { spread: 0.05, volatility: 0.02 },
  'vegetable-prices': { spread: 0.12, volatility: 0.08 },
  'property-prices': { spread: 0.4, volatility: 0.006 },
  'stock-market': { spread: 0, volatility: 0.015 },
  'vehicle-prices': { spread: 0.02, volatility: 0.003 },
  'electronics-prices': { spread: 0, volatility: 0.008 },
}

const defaultBehaviour = { spread: 0.03, volatility: 0.01 }

/** Known sample price, or the one given with the item in the app data. */
function basePriceOf({ id, samplePrice }: Product): BasePrice | undefined {
  return basePrices[id] ?? (samplePrice === undefined ? undefined : { base: samplePrice, step: samplePrice < 100 ? 0.01 : 1 })
}

const pricedProducts = products.filter(basePriceOf)

/** Repeatable pseudo-random number from 0 to 1. */
function hash(text: string): number {
  let value = 2166136261
  for (let i = 0; i < text.length; i++) {
    value = Math.imul(value ^ text.charCodeAt(i), 16777619)
  }
  value = Math.imul(value ^ (value >>> 15), 2246822507)
  return ((value ^ (value >>> 13)) >>> 0) / 4294967296
}

const roundTo = (value: number, step: number) => Number((Math.round(value / step) * step).toFixed(2))

function priceIn(productId: string, cityId: string, daysAgo: number): number {
  const product = products.find(({ id }) => id === productId)
  const place = findCity(cityId)
  const price = product && basePriceOf(product)
  if (!product || !place || !price) throw new Error(`No sample price for ${productId} in ${cityId}`)

  const { spread, volatility } = behaviour[product.category] ?? defaultBehaviour
  const isNational = findRateCategory(product.category)?.scope === 'national'
  const isReference = isNational || place.state.cities[0].id === cityId
  const seed = isNational ? productId : `${productId}:${cityId}`

  const cityFactor = isReference ? 1 : 1 + (hash(seed) - 0.5) * 2 * spread
  const latest = roundTo((price.byState?.[place.state.name] ?? price.base) * cityFactor, price.step)
  if (daysAgo === 0) return latest
  if (daysAgo === 1 && price.lastChange !== undefined) {
    return roundTo(latest - price.lastChange, price.step)
  }

  const phase = hash(`${seed}:phase`) * Math.PI * 2
  const swing =
    Math.sin(daysAgo / 9 + phase) - Math.sin(phase) + (hash(`${seed}:${daysAgo}`) - 0.5) * 0.6
  return roundTo(latest * (1 + swing * volatility), price.step)
}

const daysBefore = (date: string) => Math.max(0, dayjs(LATEST_DATE).diff(dayjs(date), 'day'))
const updatedAt = (date: string) => `${date}T09:30:00`
const mean = (values: number[]) => values.reduce((sum, value) => sum + value, 0) / values.length

function quoteIn(productId: string, cityId: string, date: string): RateQuote {
  const daysAgo = daysBefore(date)
  const price = priceIn(productId, cityId, daysAgo)
  const previous = priceIn(productId, cityId, daysAgo + 1)
  return { productId, price, change: roundTo(price - previous, 0.01) }
}

function averageOf(quotes: RateQuote[]): RateQuote {
  const { productId } = quotes[0]
  const product = products.find(({ id }) => id === productId)
  const step = (product && basePriceOf(product)?.step) ?? 0.01
  const price = roundTo(mean(quotes.map((quote) => quote.price)), step)
  const previous = roundTo(mean(quotes.map((quote) => quote.price - quote.change)), step)
  return { productId, price, change: roundTo(price - previous, 0.01) }
}

function citiesOf(stateId: string) {
  const state = findState(stateId)
  if (!state) throw new Error(`Unknown state ${stateId}`)
  return state.cities.map(({ id }) => id)
}

export function mockQuotes({ stateId, cityId, date }: QuotesParams): PlaceQuotes {
  const cityIds = cityId ? [cityId] : citiesOf(stateId)
  return {
    quotes: pricedProducts.map(({ id }) => averageOf(cityIds.map((city) => quoteIn(id, city, date)))),
    updatedAt: updatedAt(date),
  }
}

export function mockStateRates({ productId, stateId, date }: StateRatesParams): StateRates {
  const cities = citiesOf(stateId).map((cityId) => ({ cityId, ...quoteIn(productId, cityId, date) }))
  return { average: averageOf(cities), cities, updatedAt: updatedAt(date) }
}

export function mockHistory({ productId, cityId, days }: HistoryParams): RatePoint[] {
  return Array.from({ length: days }, (_, index) => {
    const daysAgo = days - 1 - index
    return {
      date: dayjs(LATEST_DATE).subtract(daysAgo, 'day').format(DATE_FORMAT),
      price: priceIn(productId, cityId, daysAgo),
    }
  })
}
