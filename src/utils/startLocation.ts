import { PREFERENCES_KEY } from '@/constants/app'
import { findCity, findState, states } from '@/constants/locations'
import { readStorage, writeStorage } from '@/store/storage'
import { nearestCityId } from '@/utils/geo'

/** The longest the first home page waits for the browser's location prompt and answer. */
const START_LOCATION_TIMEOUT_MS = 8_000

type StoredPreferences = { stateId?: unknown; cityId?: unknown } & Record<string, unknown>

const isHomePage = () => window.location.pathname.replace(/\/+$/, '/') === import.meta.env.BASE_URL

/** The device's position, or null if it is unavailable, blocked or too slow. */
async function readPosition(): Promise<GeolocationCoordinates | null> {
  // Browsers only offer this on https or localhost.
  if (!window.isSecureContext || !navigator.geolocation) return null
  try {
    // Someone who blocked it is not asked again.
    if ((await navigator.permissions?.query({ name: 'geolocation' }))?.state === 'denied') return null
  } catch {
    // Some browsers cannot tell; just ask.
  }
  return new Promise((resolve) => {
    // The browser's own timeout leaves out the time its prompt stays open.
    const giveUp = window.setTimeout(() => resolve(null), START_LOCATION_TIMEOUT_MS)
    const finish = (coords: GeolocationCoordinates | null) => {
      window.clearTimeout(giveUp)
      resolve(coords)
    }
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => finish(coords),
      () => finish(null),
      { timeout: START_LOCATION_TIMEOUT_MS, maximumAge: 300_000 },
    )
  })
}

/**
 * On the first visit to the home page, sets the city nearest to the visitor (or the first city if it cannot)
 * and saves it in localStorage before the app starts, so the home page opens on it.
 * It runs once: after that the saved city stays until the visitor changes it.
 * The position is used on the device only.
 */
export async function setStartLocation(): Promise<void> {
  const stored = (readStorage(PREFERENCES_KEY) ?? {}) as StoredPreferences
  if (findState(typeof stored.stateId === 'string' ? stored.stateId : undefined) || !isHomePage()) return

  const coords = await readPosition()
  // Too far from every listed city, or no position: the first state's main city, as before.
  const place = findCity((coords && nearestCityId(coords.latitude, coords.longitude)) ?? states[0].cities[0]?.id)
  writeStorage(PREFERENCES_KEY, { ...stored, stateId: place?.state.id ?? states[0].id, cityId: place?.city.id ?? null })
}
