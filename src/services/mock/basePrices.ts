import { chickenMeatRows } from '@/data/chickenMeat'
import { fuelGasRows } from '@/data/fuelGas'
import { groceryRiceRows } from '@/data/groceryRice'
import { stockMarketRows } from '@/data/stockMarket'
import { vegetablePricesRows } from '@/data/vegetablePrices'

export interface BasePrice {
  /** Used where `byState` has no entry. */
  base: number
  /** Prices are rounded to a multiple of this. */
  step: number
  byState?: Record<string, number>
  /** Known change on the latest day. */
  lastChange?: number
}

/** Builds prices from the feed rows, so both parts of the app show the same numbers. */
function fromRows<Row>(
  rows: Row[],
  stateOf: (row: Row) => string,
  priceOf: (row: Row) => string,
  step: number,
): BasePrice {
  const byState: Record<string, number> = {}
  for (const row of rows) {
    const price = priceOf(row)
    if (price) byState[stateOf(row)] ??= Number(price)
  }
  const prices = Object.values(byState)
  return { base: prices.reduce((sum, price) => sum + price, 0) / prices.length, step, byState }
}

const fuel = (key: 'petrol' | 'diesel' | 'cng' | 'autoLpg') =>
  fromRows(fuelGasRows, (row) => row.state, (row) => row[key], 0.01)
const lpg = (key: 'domestic' | 'commercial') =>
  fromRows(fuelGasRows, (row) => row.state, (row) => row[key], 0.5)
const vegetable = (key: 'onion' | 'potato' | 'tomato' | 'cauliflower' | 'beans' | 'bitterGourd') =>
  fromRows(vegetablePricesRows, (row) => row.state, (row) => row[key], 0.01)

const stock = (indicator: string): BasePrice => {
  const row = stockMarketRows.find((item) => item.indicator === indicator)
  return { base: Number(row?.close), step: 0.01, lastChange: Number(row?.change) }
}

export const basePrices: Record<string, BasePrice> = {
  petrol: fuel('petrol'),
  diesel: fuel('diesel'),
  cng: fuel('cng'),
  'auto-lpg': fuel('autoLpg'),
  'chicken-live': fromRows(
    chickenMeatRows.filter((row) => row.cut === 'Broiler Live'),
    (row) => row.state,
    (row) => row.rate,
    1,
  ),
  'chicken-skinless': { base: 270, step: 1 },
  'chicken-boneless': { base: 405, step: 1 },
  'chicken-country': { base: 480, step: 1 },
  mutton: { base: 805, step: 1 },
  'mutton-boneless': { base: 1000, step: 1 },
  'fish-rohu': { base: 175, step: 1 },
  'fish-pomfret': { base: 645, step: 1 },
  'gold-24k': { base: 13049, step: 1 },
  'gold-22k': { base: 11962, step: 1 },
  'gold-18k': { base: 9787, step: 1 },
  silver: { base: 161.23, step: 0.01 },
  platinum: { base: 4805, step: 1 },
  rice: fromRows(
    groceryRiceRows.filter((row) => row.commodity === 'Common / Medium Rice'),
    (row) => row.location.replace(' (State Avg)', ''),
    (row) => row.rate,
    0.01,
  ),
  'toor-dal': { base: 120, step: 0.5 },
  sugar: { base: 45, step: 0.5 },
  milk: { base: 54, step: 1 },
  eggs: { base: 65, step: 1 },
  'lpg-domestic': lpg('domestic'),
  'lpg-commercial': lpg('commercial'),
  tomato: vegetable('tomato'),
  onion: vegetable('onion'),
  potato: vegetable('potato'),
  cauliflower: vegetable('cauliflower'),
  beans: vegetable('beans'),
  'bitter-gourd': vegetable('bitterGourd'),
  land: { base: 4_500_000, step: 5000 },
  flat: { base: 5500, step: 5 },
  rent: { base: 18_000, step: 50 },
  'nifty-50': stock('Nifty 50'),
  'nifty-midcap': stock('Nifty MidCap 100'),
  sensex: stock('S&P BSE Sensex'),
  swift: { base: 649_000, step: 500 },
  creta: { base: 1_170_000, step: 500 },
  activa: { base: 76_358, step: 1 },
  'meteor-350': { base: 201_590, step: 1 },
  chetak: { base: 119_270, step: 1 },
  iqube: { base: 121_874, step: 1 },
  'iphone-16': { base: 79_900, step: 1 },
  'samsung-s25': { base: 74_999, step: 1 },
  'macbook-air': { base: 99_900, step: 1 },
  'led-tv-43': { base: 27_990, step: 1 },
}
