import type { SeoPageKey } from '@/constants/seoPages'
import type { RecordStatus } from './common'

/** Meta data of a page type, used on every address of it. Each page type has one entry at most. */
export interface SeoMeta {
  id: string
  page: SeoPageKey
  /** Always empty: the entry covers every address of its page type. Kept for the database column. */
  path: string
  /** The page's <title>, with placeholders such as {state}. */
  title: string
  description: string
  /** Comma separated. Most search engines ignore them; some site searches use them. */
  keywords: string
  /** The preferred address of the page, when others show the same content. Empty: the page's own address. */
  canonicalUrl: string
  /** Picture shown when the page is shared, e.g. on WhatsApp. Empty: the site's default. */
  ogImage: string
  /** Search engines may list the page. */
  index: boolean
  /** Search engines may follow its links. */
  follow: boolean
  status: RecordStatus
  /** ISO times. */
  createdAt: string
  updatedAt: string
}

/** What the Add and Edit forms send. */
export type SeoMetaInput = Omit<SeoMeta, 'id' | 'createdAt' | 'updatedAt'>
