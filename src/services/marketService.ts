import { USE_MOCK_DATA } from '@/constants/app'
import type { MarketRows } from '@/types/category'
import { apiClient } from './apiClient'
import { getSampleNews } from './newsService'

/** Rows for the detailed feeds, keyed by category. */
export async function getMarketRows(signal?: AbortSignal): Promise<MarketRows> {
  if (USE_MOCK_DATA) {
    const [{ marketData }, news] = await Promise.all([import('@/data/marketData'), getSampleNews(signal)])
    return { ...marketData, ...news }
  }
  return (await apiClient.get<MarketRows>('/market-rows', { signal })).data
}
