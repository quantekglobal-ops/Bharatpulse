/** Accent colours that identify a category. `soft` is a background, `dark` is readable text on it. */
export const tones = {
  orange: { main: '#EA580C', soft: '#FFF3E8', dark: '#9A3412' },
  rose: { main: '#E11D48', soft: '#FFF0F2', dark: '#9F1239' },
  amber: { main: '#D97706', soft: '#FFF8E6', dark: '#854D0E' },
  green: { main: '#16A34A', soft: '#EFFAF1', dark: '#166534' },
  blue: { main: '#2563EB', soft: '#EAF2FF', dark: '#1E40AF' },
  red: { main: '#DC2626', soft: '#F3F0FF', dark: '#991B1B' },
  teal: { main: '#0D9488', soft: '#E9FAF6', dark: '#115E59' },
  violet: { main: '#7C3AED', soft: '#F4F0FF', dark: '#5B21B6' },
  cyan: { main: '#0891B2', soft: '#E8F9FD', dark: '#155E75' },
  indigo: { main: '#4F46E5', soft: '#EEF0FF', dark: '#3730A3' },
} as const

export type ToneName = keyof typeof tones
