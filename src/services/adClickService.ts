import { API_BASE_URL, USE_MOCK_DATA } from '@/constants/app'
import { apiClient } from './apiClient'

/**
 * Tells the API an ad was tapped, for the admin panel's click counts. Fire and forget: a lost count never gets in the
 * visitor's way. sendBeacon still delivers while the page navigates away or opens the ad's site; its plain-text body
 * keeps it a simple request, with no CORS preflight. Nothing is sent on sample data.
 */
export function trackAdClick(adId: string, position: string): void {
  if (USE_MOCK_DATA) return
  const path = `/ads/${encodeURIComponent(adId)}/click`
  const body = JSON.stringify({ position })
  if (navigator.sendBeacon?.(`${API_BASE_URL}${path}`, new Blob([body], { type: 'text/plain' }))) return
  apiClient.post(path, { position }).catch(() => undefined)
}
