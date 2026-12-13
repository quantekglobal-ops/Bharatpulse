import type { NewsSlug } from './category'

/** One news item. `topic` is the `liveFilter` of its sub category. */
export type NewsRow = {
  id: string
  /** Position within its topic. Worked out from the list order, so it is not in the file. */
  rank: string
  topic: string
  /** Shown as written, e.g. "09 Dec 2026". */
  date: string
  /** Who published the story. */
  source: string
  headline: string
  details: string
}

/** Shape of public/data/news.json, apart from `rank`. List order is display order. */
export type NewsRows = Record<NewsSlug, NewsRow[]>
