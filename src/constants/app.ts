export const APP_NAME = 'infonow Admin'

export const BRAND_NAME = 'infonow'

/** The logo, in `public/brand`: the symbol alone, and the symbol with the name. */
export const LOGO_MARK_SRC = `${import.meta.env.BASE_URL}brand/logo-mark.png`
export const LOGO_FULL_SRC = `${import.meta.env.BASE_URL}brand/logo-full.png`

/**
 * The REST API (../RestApis) with its version, e.g. http://127.0.0.1:8000/api/v1. Set VITE_API_BASE_URL in .env.local.
 * Every request goes through services/apiClient.ts, which sends the signed-in token.
 */
export const API_BASE_URL: string = (import.meta.env.VITE_API_BASE_URL ?? '').replace(/\/+$/, '')

/** The main app's address, for previews of its search results. Set VITE_MAIN_APP_URL, e.g. https://example.in. */
export const MAIN_APP_URL: string = import.meta.env.VITE_MAIN_APP_URL ?? 'infonow'

/** The demo sign-in is used until an API base URL is configured. */
export const USE_MOCK_AUTH = API_BASE_URL === ''

/**
 * Sample data (kept in this browser) instead of the API, for every screen but sign-in. Used until an API base URL is
 * configured, or while VITE_MOCK_DATA is true, for an API that so far only signs in.
 */
export const USE_MOCK_API = USE_MOCK_AUTH || import.meta.env.VITE_MOCK_DATA === 'true'

/**
 * The REST API serves users, states, cities, categories and sub categories, so those screens use it whenever an API
 * is configured, even while VITE_MOCK_DATA keeps sample data on the others.
 */
export const USE_MOCK_CORE = USE_MOCK_AUTH

/** Browser storage key of the signed-in session. */
export const AUTH_STORAGE_KEY = 'bharatpulse_admin_session'

/** How long a demo session lasts. The API sets its own expiry (JWT_EXPIRE_MINUTES). */
export const DEMO_SESSION_HOURS = 8

export const MIN_PASSWORD_LENGTH = 6

/** For passwords set on the Manage Users screen; the API asks the same. */
export const MIN_NEW_PASSWORD_LENGTH = 8
export const MAX_PASSWORD_LENGTH = 72
