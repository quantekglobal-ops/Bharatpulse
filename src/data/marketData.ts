import { fuelGasRows } from './fuelGas'
import { chickenMeatRows } from './chickenMeat'
import { goldSilverRows } from './goldSilver'
import { groceryRiceRows } from './groceryRice'
import { vegetablePricesRows } from './vegetablePrices'
import { stockMarketRows } from './stockMarket'
import { vehiclePricesRows } from './vehiclePrices'
import { panchangamRows } from './panchangam'
import { topStocksRows } from './topStocks'
import { loansForexRows } from './loansForex'
import { centralGovtJobsRows } from './centralGovtJobs'
import { stateGovtJobsRows } from './stateGovtJobs'
import type { CategorySlug, NewsSlug, RecordRow } from '@/types/category'

/** Mock rows of every category except the news ones, which come from public/data/news.json. */
export const marketData: Record<Exclude<CategorySlug, NewsSlug>, RecordRow[]> = {
  'fuel-prices': fuelGasRows,
  'chicken-meat': chickenMeatRows,
  'gold-silver': goldSilverRows,
  'grocery-rice': groceryRiceRows,
  'vegetable-prices': vegetablePricesRows,
  'stock-market': stockMarketRows,
  'vehicle-prices': vehiclePricesRows,
  panchangam: panchangamRows,
  'top-100-stocks': topStocksRows,
  'loans-forex': loansForexRows,
  'central-govt-jobs': centralGovtJobsRows,
  'state-govt-jobs': stateGovtJobsRows,
}
