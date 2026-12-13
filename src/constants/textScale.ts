/** Text sizes the user can choose, as a percentage of the theme's sizes. */
export const textScales = [90, 100, 110, 120, 130] as const

export type TextScale = (typeof textScales)[number]

export const DEFAULT_TEXT_SCALE: TextScale = 100

export const isTextScale = (value: unknown): value is TextScale =>
  textScales.some((scale) => scale === value)
