import { USE_MOCK_API } from '@/constants/app'
import type { DashboardSummary } from '@/interfaces/dashboard'
import { apiClient } from './apiClient'

const DEMO_DELAY_MS = 500

const minutesAgo = (minutes: number) => new Date(Date.now() - minutes * 60 * 1000).toISOString()

/** Sample figures, until the API exists. The dashboard marks them as sample data. */
function sampleSummary(): DashboardSummary {
  return {
    stats: [
      { key: 'categories', label: 'Categories', value: 12 },
      { key: 'priceItems', label: 'Price items', value: 348, changePercent: 2.4 },
      { key: 'imageAds', label: 'Image ads', value: 3 },
      { key: 'visitors', label: 'Visitors today', value: 1820, changePercent: -3.1 },
    ],
    recentActivity: [
      { id: 'a1', message: 'Gold and silver rates updated for Telangana', actor: 'Admin', at: minutesAgo(12) },
      { id: 'a2', message: 'Petrol and diesel prices updated for 28 states', actor: 'Admin', at: minutesAgo(95) },
      { id: 'a3', message: 'Image ad "Daily Gold & Silver Rates" published', actor: 'Editor', at: minutesAgo(300) },
      { id: 'a4', message: 'Vegetable prices updated for Hyderabad', actor: 'Editor', at: minutesAgo(1440) },
    ],
    updatedAt: new Date().toISOString(),
  }
}

/** The dashboard's figures. The API is expected to answer GET /admin/dashboard with a DashboardSummary. */
export async function getDashboardSummary(signal?: AbortSignal): Promise<DashboardSummary> {
  if (USE_MOCK_API) {
    await new Promise((resolve) => setTimeout(resolve, DEMO_DELAY_MS))
    return sampleSummary()
  }
  const { data } = await apiClient.get<DashboardSummary>('/admin/dashboard', { signal })
  return data
}
