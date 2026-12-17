/**
 * Design tokens: fonts, text sizes, radii and sizes, the same as the main app's. `theme.ts` builds the MUI theme from
 * them. Components should use theme keys (`color: 'text.secondary'`, `typography: 'body2'`) and import from here only
 * for values MUI has no key for.
 */

/** Fonts. Load any new family in `index.html` as well. */
export const fontFamily = {
  base: 'Roboto, Arial, sans-serif',
} as const

export const fontWeight = {
  regular: 400,
  medium: 500,
  semibold: 600,
  bold: 700,
} as const

/** Text sizes in rem, so the user's text size setting scales all of them. 1rem = 16px at 100%. */
export const fontSize = {
  xs: '0.75rem', // 12px
  sm: '0.875rem', // 14px
  md: '1rem', // 16px
  lg: '1.125rem', // 18px
  xl: '1.25rem', // 20px
  '2xl': '1.5rem', // 24px
  '3xl': '1.75rem', // 28px
  '4xl': '2rem', // 32px
} as const

export const lineHeight = {
  tight: 1.2,
  snug: 1.3,
  normal: 1.4,
  relaxed: 1.5,
} as const

export const radii = {
  /** The theme's unit, `theme.shape.borderRadius`. */
  md: 12,
  lg: '16px',
} as const

/** Sizes of controls, in px. */
export const sizes = {
  /** Keeps controls easy to tap. */
  touchTarget: 44,
  loader: 34,
  statIcon: 44,
  /** A category's icon in the list and the form. */
  categoryIcon: 36,
  /** A colour dot in the colour list. */
  swatch: 16,
  /** An ad's banner in the Ads list, and its preview in the form. */
  adThumb: { width: 96, height: 40 },
  adPreview: { width: 240, height: 96 },
} as const

/** Fixed parts of the page frame, in px. */
export const layout = {
  drawerWidth: 248,
  /** The widest the sign-in card may be. */
  loginWidth: 420,
} as const

export const breakpoints = { xs: 0, sm: 600, md: 900, lg: 1200, xl: 1536 } as const
