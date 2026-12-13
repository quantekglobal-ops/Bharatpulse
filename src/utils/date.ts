const LOCALE = 'en-IN'

/** Dates are stored as YYYY-MM-DD; parse as local time so the day never shifts. */
const parse = (date: string) => new Date(date.includes('T') ? date : `${date}T00:00:00`)

export const formatDate = (date: string) =>
  parse(date).toLocaleDateString(LOCALE, {
    weekday: 'short',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })

export const formatShortDate = (date: string) =>
  parse(date).toLocaleDateString(LOCALE, { day: '2-digit', month: 'short' })

export const formatTime = (date: string) =>
  parse(date).toLocaleTimeString(LOCALE, { hour: '2-digit', minute: '2-digit' })
