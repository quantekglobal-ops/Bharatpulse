import type { RecordStatus } from './common'

/** A news story or article shown under a category, and optionally one of its sub categories. */
export interface NewsArticle {
  id: string
  categoryId: string
  /** Null when it belongs to the category as a whole. */
  subCategoryId: string | null
  headline: string
  /** A sentence or two shown under the headline. */
  summary: string
  /** Who published it, e.g. "The Hindu". */
  source: string
  /** Link to the full story. Empty when there is none. */
  sourceUrl: string
  /** The day it was published, as YYYY-MM-DD. */
  publishedOn: string
  status: RecordStatus
  /** ISO times. */
  createdAt: string
  updatedAt: string
}

/** What the Add and Edit forms send. */
export type NewsInput = Pick<
  NewsArticle,
  'categoryId' | 'subCategoryId' | 'headline' | 'summary' | 'source' | 'sourceUrl' | 'publishedOn' | 'status'
>
