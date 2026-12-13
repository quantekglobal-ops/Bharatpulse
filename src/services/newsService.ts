import axios from 'axios'
import { newsSlugs } from '@/types/category'
import type { NewsSlug } from '@/types/category'
import type { NewsRow, NewsRows } from '@/types/news'

const NEWS_FILE = `${import.meta.env.BASE_URL}data/news.json`

/** Fills in fields left out of the hand-edited file, so one slip cannot break the page. */
function toRows(slug: NewsSlug, items: unknown): NewsRow[] {
  const countByTopic = new Map<string, number>()
  return (Array.isArray(items) ? (items as Partial<NewsRow>[]) : []).map((item, index) => {
    const topic = String(item.topic ?? '')
    const rank = (countByTopic.get(topic) ?? 0) + 1
    countByTopic.set(topic, rank)
    return {
      id: String(item.id ?? `${slug}-news-${index + 1}`),
      rank: String(rank),
      topic,
      date: String(item.date ?? ''),
      source: String(item.source ?? ''),
      headline: String(item.headline ?? ''),
      details: String(item.details ?? ''),
    }
  })
}

/** Reads the news file. If it cannot be read, the news is empty and the other categories still work. */
export async function getSampleNews(signal?: AbortSignal): Promise<NewsRows> {
  let data: Partial<Record<NewsSlug, unknown>> = {}
  try {
    const response = await axios.get<unknown>(NEWS_FILE, { signal, headers: { 'Cache-Control': 'no-cache' } })
    if (typeof response.data !== 'object' || response.data === null) throw new Error('news.json is not valid JSON')
    data = response.data
  } catch (error) {
    if (axios.isCancel(error)) throw error
    console.error('The news could not be loaded:', error)
  }
  return Object.fromEntries(newsSlugs.map((slug) => [slug, toRows(slug, data[slug])])) as NewsRows
}
