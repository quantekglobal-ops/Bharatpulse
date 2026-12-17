import { findRateCategory } from '@/constants/rateCategories'
import { landingPath, routes } from '@/constants/routes'
import { categories } from './categories'

const livePath = (categoryId: string) =>
  categories.some(({ slug }) => slug === categoryId) ? routes.searchCategory(categoryId) : undefined

const pricePath = (categoryId: string, stateId: string) => {
  const category = findRateCategory(categoryId)
  return category && landingPath(category, stateId)
}

/** Categories that are a page of their own, without prices or records. */
const toolPaths: Partial<Record<string, string>> = {
  'emi-calculator': routes.emiCalculator,
  'gst-calculator': routes.gstCalculator,
}

/**
 * A category's own page, its prices in the user's state (`stateId`), or its live data if it has neither.
 * Undefined for a category with nowhere to go.
 */
export const categoryPath = (categoryId: string, stateId: string) =>
  toolPaths[categoryId] ?? pricePath(categoryId, stateId) ?? livePath(categoryId)

/** Whether a category has a page to open, whatever the state. */
export const hasCategoryPage = (categoryId: string) =>
  Boolean(toolPaths[categoryId] ?? findRateCategory(categoryId) ?? livePath(categoryId))

/** Ads open live data first. */
export const adPath = (categoryId: string, stateId: string) => livePath(categoryId) ?? pricePath(categoryId, stateId)
