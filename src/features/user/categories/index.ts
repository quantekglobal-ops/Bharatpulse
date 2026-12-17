import { getAppData } from '@/services/appDataService'
import { fuelGas } from './fuel-prices'
import { chickenMeat } from './chicken-meat'
import { goldSilver } from './gold-silver'
import { groceryRice } from './grocery-rice'
import { vegetablePrices } from './vegetable-prices'
import { stockMarket } from './stock-market'
import { vehiclePrices } from './vehicle-prices'
import { panchangam } from './panchangam'
import { loansForex } from './loans-forex'
import { govtJobs } from './govt-jobs'
import { govtSchemes } from './govt-schemes'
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
  loansForex,
  ...newsCategories,
  govtJobs,
  govtSchemes,
]

/** The Live Data categories listed in the app data, in its order. */
export const categories = getAppData().categories.flatMap(({ id, liveData }) =>
  liveData ? layouts.filter(({ slug }) => slug === id) : [],
)
