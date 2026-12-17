import dayjs from 'dayjs'

export const APP_NAME = 'infonow'

/** The two parts of the name; the second is in the logo's orange. */
export const APP_NAME_PARTS = ['info', 'now'] as const

/** The short line under the name in the logo. */
export const APP_TAGLINE = 'Tap to know'

/** The logo symbol, in `public/brand`. */
export const LOGO_MARK_SRC = `${import.meta.env.BASE_URL}brand/logo-mark.png`

export const API_BASE_URL: string = import.meta.env.VITE_API_BASE_URL ?? ''

/** Where Contact us sends messages, through the visitor's email app. Empty: the form cannot be sent yet. */
export const CONTACT_EMAIL: string = (import.meta.env.VITE_CONTACT_EMAIL ?? '').trim()

/** When the Disclaimer and Privacy Policy last changed, as shown on them. */
export const POLICIES_UPDATED = '17 December 2026'

/** Sample data is used until an API base URL is configured. */
export const USE_MOCK_DATA = API_BASE_URL === ''

/** Browser storage key of the language and location. */
export const PREFERENCES_KEY = 'daily_rates_preferences'

export const DATE_FORMAT = 'YYYY-MM-DD'

/** The sample data is a snapshot of this day; a real API always has today's rates. */
export const LATEST_DATE = USE_MOCK_DATA ? '2026-12-09' : dayjs().format(DATE_FORMAT)

/** How far back the date picker goes. */
export const HISTORY_DAYS = 90
