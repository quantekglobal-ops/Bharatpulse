import { getAppData } from '@/services/appDataService'
import { fuelGas } from './fuel-prices'
import { chickenMeat } from './chicken-meat'
import { goldSilver } from './gold-silver'
import { groceryRice } from './grocery-rice'
import { vegetablePrices } from './vegetable-prices'
import { stockMarket } from './stock-market'
import { vehiclePrices } from './vehicle-prices'
import { panchangam } from './panchangam'
import { topStocks } from './top-100-stocks'
import { loansForex } from './loans-forex'
import { centralGovtJobs } from './central-govt-jobs'
import { stateGovtJobs } from './state-govt-jobs'
import { newsCategories } from './news'

const layouts = [
  fuelGas,
  chickenMeat,
  goldSilver,
  groceryRice,
  vegetablePrices,
  stockMarket,
  vehiclePrices,
  panchangam,
  topStocks,
  loansForex,
  ...newsCategories,
  centralGovtJobs,
  stateGovtJobs,
]

/** The Live Data categories listed in the app data, in its order. */
export const categories = getAppData().categories.flatMap(({ id, liveData }) =>
  liveData ? layouts.filter(({ slug }) => slug === id) : [],
)
