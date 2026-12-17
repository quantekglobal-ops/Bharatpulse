import type { RecordStatus } from './common'

export interface Category {
  id: string
  name: string
  /** Part of the app's addresses, e.g. "gold-silver". */
  slug: string
  /** The icon's code, as Material Icons names it, e.g. "LocalGasStation". */
  icon: string
  /** The icon's colour, by the main app's name for it, e.g. "orange". */
  color: string
  /** Whether it is split into sub categories, or opens straight on its content. */
  hasSubCategories: boolean
  /** Whether the app shows a price graph for it. */
  showGraph: boolean
  description: string
  status: RecordStatus
  /** ISO times. */
  createdAt: string
  updatedAt: string
}

/** What the Add and Edit forms send. */
export type CategoryInput = Pick<Category, 'name' | 'slug' | 'icon' | 'color' | 'hasSubCategories' | 'showGraph' | 'description' | 'status'>
