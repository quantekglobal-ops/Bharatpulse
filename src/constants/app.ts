import dayjs from 'dayjs'

export const APP_NAME = 'Bharat Pulse'

export const API_BASE_URL: string = import.meta.env.VITE_API_BASE_URL ?? ''

/** Sample data is used until an API base URL is configured. */
export const USE_MOCK_DATA = API_BASE_URL === ''

/** Browser storage key of the language and location. */
export const PREFERENCES_KEY = 'daily_rates_preferences'

export const DATE_FORMAT = 'YYYY-MM-DD'

/** The sample data is a snapshot of this day; a real API always has today's rates. */
export const LATEST_DATE = USE_MOCK_DATA ? '2026-12-09' : dayjs().format(DATE_FORMAT)

/** How far back the date picker goes. */
export const HISTORY_DAYS = 90
