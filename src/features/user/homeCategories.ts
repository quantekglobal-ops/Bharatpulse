import { categoryLook } from '@/constants/categoryIcons'
import { productsIn } from '@/constants/products'
import { getAppData } from '@/services/appDataService'
import type { MarketRows } from '@/types/category'
import { categoryPath } from './categoryPath'
import { categories } from './categories'

/** Categories on the Home page, whether they have live data, price screens or a page of their own. */
export const homeCategories = getAppData()
  .categories.filter(({ id, showOnHome }) => showOnHome && categoryPath(id))
  .map((data) => {
    const live = categories.find(({ slug }) => slug === data.id)
    return {
      slug: data.id,
      shortLabel: data.name,
      caption: data.caption,
      ...categoryLook(data),
      to: categoryPath(data.id),
      /** Number of live records, or of priced items if there is no live data. */
      countItems: (rows?: MarketRows) =>
        live ? rows?.[live.slug].length : productsIn(data.id).length,
    }
  })
