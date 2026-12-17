import { USE_MOCK_API } from '@/constants/app'
import type { RecordStatus } from '@/interfaces/common'
import type { NewsArticle, NewsInput } from '@/interfaces/news'
import { apiClient } from './apiClient'
import { createMockCollection } from './mock/mockCollection'
import { seedNews } from './mock/seedContent'

const ENDPOINT = '/admin/news'

const mock = createMockCollection<NewsArticle>('bharatpulse_admin_news', seedNews)

const clean = (input: NewsInput): NewsInput => ({
  ...input,
  headline: input.headline.trim(),
  summary: input.summary.trim(),
  source: input.source.trim(),
  sourceUrl: input.sourceUrl.trim(),
})

export async function listNews(signal?: AbortSignal): Promise<NewsArticle[]> {
  if (USE_MOCK_API) return mock.list()
  const { data } = await apiClient.get<NewsArticle[]>(ENDPOINT, { signal })
  return data
}

export async function createNews(input: NewsInput): Promise<NewsArticle> {
  const body = clean(input)
  if (USE_MOCK_API) {
    const now = new Date().toISOString()
    return mock.insert({ ...body, id: crypto.randomUUID(), createdAt: now, updatedAt: now })
  }
  const { data } = await apiClient.post<NewsArticle>(ENDPOINT, body)
  return data
}

export async function updateNews(id: string, input: NewsInput): Promise<NewsArticle> {
  const body = clean(input)
  if (USE_MOCK_API) return mock.update(id, body)
  const { data } = await apiClient.put<NewsArticle>(`${ENDPOINT}/${id}`, body)
  return data
}

export async function setNewsStatus(id: string, status: RecordStatus): Promise<NewsArticle> {
  if (USE_MOCK_API) return mock.update(id, { status })
  const { data } = await apiClient.patch<NewsArticle>(`${ENDPOINT}/${id}/status`, { status })
  return data
}
