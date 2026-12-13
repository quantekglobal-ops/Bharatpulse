/** In the order of the language menu. The app is written in English; Google translates it to the others. */
export const languages = {
  en: 'English',
  te: 'తెలుగు',
  hi: 'हिंदी',
  ta: 'தமிழ்',
  kn: 'ಕನ್ನಡ',
  ml: 'മലയാളം',
} as const

export type Language = keyof typeof languages

export const SOURCE_LANGUAGE: Language = 'en'

export const isLanguage = (value: unknown): value is Language =>
  typeof value === 'string' && Object.hasOwn(languages, value)
