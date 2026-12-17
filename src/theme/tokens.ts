/**
 * Design tokens shared by every theme: fonts, text sizes, radii, motion and sizes. The colours of each theme are in
 * `palettes.ts`.
 *
 * Change a value here and it changes everywhere. `theme.ts` builds the MUI themes from these tokens, and the
 * active theme also publishes them as CSS variables (`--bp-…`) for plain CSS. Components should use theme keys
 * (`color: 'text.secondary'`, `typography: 'body2'`, `borderRadius: 1`) and import from here only for values
 * MUI has no key for, such as `radii.pill`.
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

/**
 * Corner radii. In `sx`, `borderRadius: 1` means `radii.md` (the theme's unit); use these strings for other radii.
 */
export const radii = {
  none: '0',
  sm: '8px',
  /** The theme's unit, `theme.shape.borderRadius`. */
  md: 12,
  lg: '16px',
  /** Fully rounded ends, for pill buttons and chips. */
  pill: '999px',
  round: '50%',
} as const

export const motion = {
  fast: '0.2s ease',
  medium: '0.3s ease',
  slow: '0.5s ease',
} as const

/** Colours of the logo, the same in every theme. */
export const brandColors = {
  /** The orange of "now" in the logo. */
  accent: 'linear-gradient(90deg, #FFA41B 0%, #FF6A13 100%)',
  accentSolid: '#FF8A1A',
  /** Dark yellow of the tagline under the name. */
  tagline: '#EAB308',
} as const

/** Sizes of controls and pictures, in px. */
export const sizes = {
  /** Keeps controls easy to tap. */
  touchTarget: 44,
  /** The smallest a control may be. */
  touchTargetMin: 32,
  /** Category icon tiles. */
  avatar: { xs: 32, sm: 40, md: 44, lg: 52, xl: 56 },
  /** The logo symbol in the site header. */
  logoMark: { xs: 30, sm: 40 },
  loader: 34,
  /** Image ad banners. Wider banners need more height, or the image loses its top and bottom. */
  adBanner: { xs: 76, sm: 88, md: 104 },
  adBannerWide: { xs: 96, sm: 112, md: 136 },
  chart: {
    height: 280,
    axisWidth: 72,
    margin: { left: 4, right: 24, top: 16, bottom: 4 },
  },
} as const

/** Fixed parts of the page frame, in px. */
export const layout = {
  /** The site header, which stays at the top of every screen. */
  siteHeaderHeight: 52,
  /** The search bar on the feed pages, including its progress line. */
  feedToolbarHeight: 64,
  /** Space kept free under the content on phones, for the bottom navigation. */
  bottomNavSpace: 72,
  feedSidebarWidth: 256,
  drawerWidth: 320,
  /** The widest a short message may run. */
  messageWidth: 384,
} as const

export const breakpoints = { xs: 0, sm: 600, md: 900, lg: 1200, xl: 1536 } as const
