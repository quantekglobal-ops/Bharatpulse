import axios from 'axios'
import { USE_MOCK_DATA } from '@/constants/app'
import type { AppData } from '@/interfaces/appData'
import { apiClient } from './apiClient'

const APP_DATA_FILE = `${import.meta.env.BASE_URL}data/app-data.json`
const lists = ['categories', 'subCategories', 'states', 'cities', 'sponsoredAds'] as const

let appData: AppData | undefined

function checkAppData(data: unknown): AppData {
  const record = (typeof data === 'object' && data !== null ? data : {}) as Record<string, unknown>
  const missing = lists.filter((name) => !Array.isArray(record[name]))
  if (missing.length > 0) {
    throw new Error(`App data is not valid JSON or lacks these lists: ${missing.join(', ')}`)
  }
  return data as AppData
}

/** Loads categories, sub categories, states, cities and ads. Runs once, before the app starts. */
export async function loadAppData(): Promise<void> {
  const { data } = USE_MOCK_DATA
    ? // Always check for a newer file, so edits show up on the next reload.
      await axios.get<unknown>(APP_DATA_FILE, { headers: { 'Cache-Control': 'no-cache' } })
    : await apiClient.get<unknown>('/app-data')
  appData = checkAppData(data)
}

export function getAppData(): AppData {
  if (!appData) throw new Error('App data was read before it was loaded')
  return appData
}
