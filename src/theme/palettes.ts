import { PREFERENCES_KEY } from '@/constants/app'
import { readStorage } from '@/store/storage'
import type { ToneName } from './tones'
import { tones as lightTones } from './tones'

/**
 * The colours of each theme the user can choose. Everything else (fonts, sizes, radii) is shared and lives in
 * `tokens.ts`. To add a theme, add an entry here: it shows up in the theme menu by itself.
 */

interface ColorSet {
  main: string
  light: string
  dark?: string
  contrastText: string
}

/** A category's accent colours. `soft` is a background, `dark` is readable text on it. */
export interface ToneColors {
  main: string
  soft: string
  dark: string
}

export type Tones = Record<ToneName, ToneColors>

export interface ThemePalette {
  /** Name in the theme menu. */
  label: string
  mode: 'light' | 'dark'
  primary: Required<ColorSet>
  secondary: Required<ColorSet>
  success: ColorSet
  error: ColorSet
  warning: ColorSet
  info: ColorSet
  text: { primary: string; secondary: string }
  background: { default: string; paper: string }
  divider: string
  /** The dark band of the site header, page title strip, ticker and footer, in every theme. */
  header: { main: string; contrastText: string; selected: string }
  gradients: {
    header: string
    progress: string
    /** Behind the whole page, in place of the plain background colour. Only for gradient themes. */
    page?: string
  }
  shadows: { card: string; cardHover: string }
  tones: Tones
  /**
   * Glass themes only: cards, menus and the sticky header are see-through and blur what is behind them.
   * `background.paper` is then a see-through colour too.
   */
  glass?: {
    /** The CSS backdrop-filter. */
    blur: string
    /** The light edge of a pane of glass. */
    border: string
    /** Menus, dialogs and drawers: less see-through, so their text stays easy to read over anything. */
    overlay: string
    /** The sticky site header. */
    header: string
  }
}

const classic: ThemePalette = {
  label: 'Classic Blue',
  mode: 'light',
  primary: { main: '#0A4FB5', dark: '#062B63', light: '#E8F0FE', contrastText: '#FFFFFF' },
  secondary: { main: '#F59E0B', dark: '#B45309', light: '#FFF4DC', contrastText: '#062B63' },
  success: { main: '#15803D', light: '#E6F7EB', contrastText: '#FFFFFF' },
  error: { main: '#B91C1C', light: '#FDECEC', contrastText: '#FFFFFF' },
  warning: { main: '#B45309', light: '#FFF6E5', contrastText: '#FFFFFF' },
  info: { main: '#0369A1', light: '#E8F4FD', contrastText: '#FFFFFF' },
  text: { primary: '#0B1F44', secondary: '#54627C' },
  background: { default: '#F5F8FD', paper: '#FFFFFF' },
  divider: '#DFE7F3',
  header: { main: '#062B63', contrastText: '#FFFFFF', selected: 'rgba(255, 255, 255, 0.18)' },
  gradients: {
    header: 'linear-gradient(160deg, #062B63 0%, #0A3F8C 60%, #0A4FB5 100%)',
    progress: 'linear-gradient(90deg, #0A4FB5, #F59E0B)',
  },
  shadows: { card: '0 2px 10px rgba(6, 43, 99, 0.05)', cardHover: '0 6px 20px rgba(6, 43, 99, 0.16)' },
  tones: lightTones,
}

/** Category colours on dark backgrounds: dim backgrounds, light text. */
const darkTones: Tones = {
  orange: { main: '#EA580C', soft: '#3A1E0E', dark: '#FDBA74' },
  rose: { main: '#E11D48', soft: '#3A1220', dark: '#FDA4AF' },
  amber: { main: '#D97706', soft: '#36270A', dark: '#FCD34D' },
  green: { main: '#16A34A', soft: '#0F2E1C', dark: '#86EFAC' },
  blue: { main: '#2563EB', soft: '#14244A', dark: '#93C5FD' },
  red: { main: '#DC2626', soft: '#3A1414', dark: '#FCA5A5' },
  teal: { main: '#0D9488', soft: '#0B2E2B', dark: '#5EEAD4' },
  violet: { main: '#7C3AED', soft: '#24174A', dark: '#C4B5FD' },
  cyan: { main: '#0891B2', soft: '#0B2A36', dark: '#67E8F9' },
  indigo: { main: '#4F46E5', soft: '#1C1C4A', dark: '#A5B4FC' },
}

const midnight: ThemePalette = {
  label: 'Midnight',
  mode: 'dark',
  primary: { main: '#60A5FA', dark: '#3B82F6', light: '#172A46', contrastText: '#0B1220' },
  secondary: { main: '#FBBF24', dark: '#D97706', light: '#3A2E0B', contrastText: '#1A1300' },
  success: { main: '#4ADE80', light: '#0F2E1C', contrastText: '#052E16' },
  error: { main: '#F87171', light: '#3B1414', contrastText: '#2A0A0A' },
  warning: { main: '#FBBF24', light: '#33270A', contrastText: '#1A1300' },
  info: { main: '#38BDF8', light: '#0C2A3D', contrastText: '#06202E' },
  text: { primary: '#E5ECF6', secondary: '#9AA8BD' },
  background: { default: '#0B1220', paper: '#121B2E' },
  divider: '#24314A',
  header: { main: '#060B16', contrastText: '#E5ECF6', selected: 'rgba(255, 255, 255, 0.12)' },
  gradients: {
    header: 'linear-gradient(160deg, #060B16 0%, #0E1A33 60%, #13284F 100%)',
    progress: 'linear-gradient(90deg, #60A5FA, #FBBF24)',
  },
  shadows: { card: '0 2px 10px rgba(0, 0, 0, 0.3)', cardHover: '0 6px 20px rgba(0, 0, 0, 0.5)' },
  tones: darkTones,
}

/** Warm dusk: a plum-to-crimson header, rose and orange accents and a peach-to-blush page. */
const twilight: ThemePalette = {
  label: 'Twilight Gradient',
  mode: 'light',
  primary: { main: '#BE185D', dark: '#831843', light: '#FDE7F0', contrastText: '#FFFFFF' },
  secondary: { main: '#F97316', dark: '#C2410C', light: '#FFEDD5', contrastText: '#2A0A12' },
  success: { main: '#15803D', light: '#E6F7EB', contrastText: '#FFFFFF' },
  error: { main: '#B91C1C', light: '#FDECEC', contrastText: '#FFFFFF' },
  warning: { main: '#B45309', light: '#FFF6E5', contrastText: '#FFFFFF' },
  info: { main: '#0369A1', light: '#E8F4FD', contrastText: '#FFFFFF' },
  text: { primary: '#2A0E1F', secondary: '#6B4A5A' },
  background: { default: '#FFF7F3', paper: '#FFFFFF' },
  divider: '#F3DCE3',
  header: { main: '#3B0764', contrastText: '#FFFFFF', selected: 'rgba(255, 255, 255, 0.18)' },
  gradients: {
    header: 'linear-gradient(120deg, #3B0764 0%, #6B1150 50%, #9F1239 100%)',
    progress: 'linear-gradient(90deg, #BE185D, #F97316)',
    page: 'linear-gradient(180deg, #FFF7ED 0%, #FFF1F2 50%, #FDF2F8 100%)',
  },
  shadows: { card: '0 2px 12px rgba(59, 7, 100, 0.07)', cardHover: '0 8px 24px rgba(159, 18, 57, 0.18)' },
  tones: lightTones,
}

/** Frosted panes over soft sky, lavender and pink light. */
const glass: ThemePalette = {
  label: 'Frosted Glass',
  mode: 'light',
  primary: { main: '#2563EB', dark: '#1E3A8A', light: 'rgba(219, 234, 254, 0.8)', contrastText: '#FFFFFF' },
  secondary: { main: '#7C3AED', dark: '#5B21B6', light: 'rgba(237, 233, 254, 0.8)', contrastText: '#FFFFFF' },
  success: { main: '#15803D', light: '#E6F7EB', contrastText: '#FFFFFF' },
  error: { main: '#B91C1C', light: '#FDECEC', contrastText: '#FFFFFF' },
  warning: { main: '#B45309', light: '#FFF6E5', contrastText: '#FFFFFF' },
  info: { main: '#0369A1', light: '#E8F4FD', contrastText: '#FFFFFF' },
  text: { primary: '#0F172A', secondary: '#475569' },
  background: { default: '#EEF4FF', paper: 'rgba(255, 255, 255, 0.66)' },
  divider: 'rgba(148, 163, 184, 0.35)',
  header: { main: '#0F1B3D', contrastText: '#FFFFFF', selected: 'rgba(255, 255, 255, 0.2)' },
  gradients: {
    header: 'linear-gradient(135deg, rgba(15, 27, 61, 0.86) 0%, rgba(30, 58, 138, 0.8) 55%, rgba(91, 33, 182, 0.78) 100%)',
    progress: 'linear-gradient(90deg, #2563EB, #7C3AED)',
    page: [
      'radial-gradient(circle at 8% 12%, rgba(125, 211, 252, 0.55) 0, transparent 42%)',
      'radial-gradient(circle at 92% 18%, rgba(196, 181, 253, 0.55) 0, transparent 45%)',
      'radial-gradient(circle at 50% 95%, rgba(249, 168, 212, 0.45) 0, transparent 50%)',
      'linear-gradient(135deg, #EEF4FF 0%, #F4F0FF 50%, #FDF2F8 100%)',
    ].join(', '),
  },
  shadows: { card: '0 4px 24px rgba(15, 23, 42, 0.08)', cardHover: '0 8px 32px rgba(15, 23, 42, 0.16)' },
  tones: lightTones,
  glass: {
    blur: 'blur(16px) saturate(160%)',
    border: 'rgba(255, 255, 255, 0.7)',
    overlay: 'rgba(255, 255, 255, 0.9)',
    header: 'rgba(15, 27, 61, 0.82)',
  },
}

export const palettes = { classic, midnight, twilight, glass } satisfies Record<string, ThemePalette>

export type ThemeName = keyof typeof palettes

export const themeNames = Object.keys(palettes) as ThemeName[]

export const DEFAULT_THEME: ThemeName = 'classic'

export const isThemeName = (value: unknown): value is ThemeName =>
  typeof value === 'string' && Object.hasOwn(palettes, value)

/** The theme saved with the user's preferences. Read on its own, so the loading screen has it too. */
export function readStoredThemeName(): ThemeName {
  const stored = readStorage(PREFERENCES_KEY) as { themeName?: unknown } | null
  return isThemeName(stored?.themeName) ? stored.themeName : DEFAULT_THEME
}
