import type { RateCategory } from '@/interfaces/rates'
import { getAppData } from '@/services/appDataService'
import { categoryLook } from './categoryIcons'
import { productsIn } from './products'

/** Categories with price screens. One without items has nothing to show, so it is left out. */
export const rateCategories: RateCategory[] = getAppData().categories.flatMap(({ id, prices }) => {
  if (!prices || productsIn(id).length === 0) return []
  const { title, shortTitle, scope, landing } = prices
  return [{ slug: id, title, shortTitle, scope, landing, ...categoryLook(prices) }]
})

export const localCategories = rateCategories.filter(({ scope }) => scope === 'local')

export const findRateCategory = (slug: string | null | undefined) =>
  rateCategories.find((category) => category.slug === slug)
