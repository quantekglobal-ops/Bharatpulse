import { defineCategory } from '@/features/user/categories/defineCategory'
import { newsSlugs } from '@/types/category'
import type { NewsRow } from '@/types/news'
import { columns } from './columns'
import { TopicNewsCard } from './TopicNewsCard'

/** News categories: the sub categories, if any, filter the items by topic. */
export const newsCategories = newsSlugs.map((slug) =>
  defineCategory<NewsRow>({ slug, columns, filter: { kind: 'row', key: 'topic' }, Card: TopicNewsCard }),
)
