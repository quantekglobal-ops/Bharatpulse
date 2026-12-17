import type { RecordStatus } from './common'

export interface SubCategory {
  id: string
  /** The category it belongs to. */
  categoryId: string
  name: string
  slug: string
  status: RecordStatus
  /** ISO times. */
  createdAt: string
  updatedAt: string
}

/** What the Add and Edit forms send. */
export type SubCategoryInput = Pick<SubCategory, 'categoryId' | 'name' | 'slug' | 'status'>
