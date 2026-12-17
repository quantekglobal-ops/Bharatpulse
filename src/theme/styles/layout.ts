import type { Breakpoint, Theme } from '@mui/material/styles'
import type { ThemePalette } from '../palettes'
import { brandColors, fontWeight, layout, radii, sizes } from '../tokens'
import { PAGE_PADDING_Y, tightBlockRules } from './pageSpacing'
import type { Style, StyleSheet } from './types'

/** Styles of the page frame: src/components/layout and src/layouts. */

export const asideLayoutStyles = {
  root: (hasTop: boolean) => ({
    display: 'grid',
    gap: 2,
    gridTemplateColumns: { xs: 'minmax(0, 1fr)', lg: 'minmax(0, 2fr) minmax(0, 1fr)' },
    gridTemplateRows: { lg: 'auto 1fr' },
    gridTemplateAreas: {
      xs: '"top" "main" "bottom"',
      lg: hasTop ? '"main top" "main bottom"' : '"main bottom" "main bottom"',
    },
  }),
  top: { gridArea: 'top' },
  main: { gridArea: 'main' },
  bottom: { gridArea: 'bottom', display: 'flex', flexDirection: 'column', gap: 2 },
} satisfies StyleSheet

export const bottomNavStyles = {
  root: {
    display: { md: 'none' },
    position: 'fixed',
    insetInline: 0,
    bottom: 0,
    zIndex: 'appBar',
    pb: 'env(safe-area-inset-bottom)',
  },
  bar: { height: 'auto', minHeight: 56 },
  item: {
    // All items must fit on a 320px screen.
    flex: '1 1 auto',
    minWidth: 0,
    px: 0.25,
    py: 0.75,
    gap: 0.25,
    // Keeps the icons in line when a label wraps.
    justifyContent: 'flex-start',
  },
} satisfies StyleSheet

export const brandNameStyles = {
  root: { fontWeight: fontWeight.bold, letterSpacing: '-0.01em' },
  highlight: {
    color: brandColors.accentSolid,
    // The logo's orange gradient, where the browser can paint text with it.
    '@supports (background-clip: text)': {
      background: brandColors.accent,
      backgroundClip: 'text',
      color: 'transparent',
    },
  },
} satisfies StyleSheet

export const headerNavStyles = {
  // Scrolls in the rare case that large text leaves too little room.
  root: { columnGap: { md: 0, xl: 0.5 }, overflowX: 'auto' },
  link: (theme: Theme) => ({
    px: { md: 1, xl: 1.5 },
    // Long names in other languages take two lines.
    whiteSpace: 'normal',
    lineHeight: 1.2,
    '& .MuiButton-startIcon': { display: { md: 'none', xl: 'inherit' } },
    '&[aria-current]': { bgcolor: theme.palette.header.selected },
  }),
} satisfies StyleSheet

export const languageMenuStyles = {
  button: {
    borderRadius: radii.pill,
    borderColor: { xs: 'transparent', sm: 'currentcolor' },
    px: { xs: 0, sm: 1.5 },
    minWidth: 36,
    // Phones only have room for the symbol.
    '& .MuiButton-startIcon': { ml: 0, mr: { xs: 0, sm: 1 } },
    '& .MuiButton-endIcon, & > span[translate]': { display: { xs: 'none', sm: 'inherit' } },
  },
  check: { pl: 2 },
  credit: { px: 2, pt: 1 },
} satisfies StyleSheet

/** The location and weather buttons of the header: phones show the text under the icon. */
const headerInfoButton = {
  flexDirection: { xs: 'column', sm: 'row' },
  lineHeight: { xs: 1.1, sm: 'inherit' },
  px: { xs: 0.25, sm: 1 },
} satisfies Style

const headerInfoText = {
  typography: { xs: 'caption', sm: 'button' },
  lineHeight: { xs: 1.1 },
} satisfies Style

export const locationLinkStyles = {
  button: { ...headerInfoButton, gap: { xs: 0, sm: 0.25 }, minWidth: 36, maxWidth: { xs: 72, sm: 'none' }, flexShrink: 1 },
  name: { ...headerInfoText, maxWidth: '100%', overflow: 'hidden', textOverflow: 'ellipsis' },
} satisfies StyleSheet

export const weatherButtonStyles = {
  button: { ...headerInfoButton, gap: { xs: 0, sm: 0.5 }, minWidth: 32 },
  temperature: headerInfoText,
  details: { my: 2 },
} satisfies StyleSheet

export const menuButtonStyles = {
  item: { minHeight: 48, borderRadius: 1 },
  icon: { minWidth: 40 },
  /** Above the More links, as above the theme list. */
  heading: { px: 1, pt: 2, pb: 0.5 },
} satisfies StyleSheet

export const pageContainerStyles = {
  root: (theme: Theme) => ({ py: PAGE_PADDING_Y, ...tightBlockRules(theme) }),
} satisfies StyleSheet

export const pageHeaderStyles = {
  root: (theme: Theme) => ({
    position: 'relative',
    overflow: 'hidden',
    color: 'header.contrastText',
    background: theme.palette.gradients.header,
    // Glass themes: the page's light shows through, blurred.
    ...(theme.palette.glass && { backdropFilter: theme.palette.glass.blur }),
    borderBottom: 2,
    borderColor: 'secondary.main',
  }),
  /** Large faint icon behind the title. */
  decoration: (hasChildren: boolean) => ({
    position: 'absolute',
    right: { xs: 48, md: hasChildren ? '52%' : '8%' },
    bottom: -16,
    fontSize: 72,
    opacity: 0.14,
  }),
  content: (hasChildren: boolean) => ({
    position: 'relative',
    display: { md: 'flex' },
    alignItems: 'center',
    columnGap: 4,
    py: hasChildren ? 1 : 0,
  }),
  titleRow: { flex: 1, minWidth: 0, minHeight: sizes.touchTarget, alignItems: 'center' },
  titles: { flex: 1, minWidth: 0, flexWrap: 'wrap', alignItems: 'baseline', columnGap: 1.5, py: 0.5 },
  title: { overflowWrap: 'anywhere' },
  subtitle: { opacity: 0.9 },
  extra: { display: 'flex', alignItems: 'center', gap: 1, mt: { xs: 0.5, md: 0 }, width: { md: '45%' } },
  extraContent: { flex: 1, minWidth: 0 },
} satisfies StyleSheet

interface DockedSize {
  width: number
  height: number
}

export const scrollControlStyles = {
  /** The gap a bar keeps for the control: its size, or nothing. */
  spot: (size: DockedSize | null) => ({ flexShrink: 0, ...size }),
  /**
   * Always fixed under the header at the top right, before and after scrolling. On wide screens it lines up with the
   * right edge of the page's content, which is at most the xl breakpoint (1536px) wide with 24px margins.
   */
  root: {
    position: 'fixed',
    top: layout.siteHeaderHeight + 8,
    // For a fixed element, 100% is the window's width without its scrollbar.
    right: { xs: 16, sm: 'max(24px, calc((100% - 1536px) / 2 + 24px))' },
    zIndex: 'appBar',
    display: 'flex',
    alignItems: 'center',
    flexShrink: 0,
    borderRadius: radii.pill,
    overflow: 'hidden',
    // Gold, like the button.
    bgcolor: 'secondary.light',
    borderColor: 'secondary.main',
  },
  toggle: {
    minWidth: sizes.touchTargetMin,
    minHeight: sizes.touchTargetMin,
    p: 0.5,
    color: 'secondary.contrastText',
    bgcolor: 'secondary.main',
    '&:hover': { bgcolor: 'secondary.dark', color: 'common.white' },
  },
  label: { px: 0.75, color: 'text.primary', fontWeight: 'fontWeightMedium', lineHeight: 1 },
  speed: { borderRadius: radii.none, minWidth: 36, minHeight: sizes.touchTargetMin, px: 1, py: 0, color: 'secondary.dark' },
} satisfies StyleSheet

export const siteFooterStyles = {
  root: { display: { xs: 'none', md: 'block' }, mt: 3, bgcolor: 'header.main', color: 'header.contrastText' },
  container: { py: 3 },
  row: { alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 2 },
  tagline: { mb: 0.5, letterSpacing: '0.06em', fontWeight: fontWeight.semibold, color: brandColors.tagline },
  note: { opacity: 0.85 },
  links: { flexWrap: 'wrap', columnGap: 3, rowGap: 1 },
  /** Settings, Disclaimer, Privacy Policy and Contact us, under the main links. */
  bottom: { mt: 2, pt: 2, borderTop: 1, borderColor: 'divider', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 1 },
  pageLinks: { flexWrap: 'wrap', columnGap: 2.5, rowGap: 0.5 },
  copyright: { opacity: 0.85 },
} satisfies StyleSheet

export const siteHeaderStyles = {
  root: (theme: Theme) => ({
    position: 'sticky',
    top: 0,
    // Above the sticky search bar of the feed pages.
    zIndex: theme.zIndex.appBar + 1,
    bgcolor: 'header.main',
    // Glass themes: the page scrolls by under frosted glass.
    ...(theme.palette.glass && {
      bgcolor: theme.palette.glass.header,
      backdropFilter: theme.palette.glass.blur,
      WebkitBackdropFilter: theme.palette.glass.blur,
    }),
    color: 'header.contrastText',
  }),
  container: { px: { xs: 1, sm: 2, lg: 3 } },
  row: {
    alignItems: 'center',
    height: layout.siteHeaderHeight,
    columnGap: { xs: 0.25, sm: 1 },
    // Everything has to fit in one row, also on a 320px screen.
    '& .MuiButtonBase-root': { minHeight: 40 },
    '& .MuiIconButton-root': { minWidth: { xs: 36, sm: 40 }, p: 0.5 },
  },
  /** The menu button, shown until the screen has room for the full menu. */
  menuButton: (fullMenuFrom: Breakpoint) => ({ display: { [fullMenuFrom]: 'none' }, flexShrink: 0 }),
  // Never shrinks, so the name is not cut short; the location name gives way instead.
  /**
   * Logo, name and tagline. Phones: the tagline runs under both the logo and the name.
   * Wider screens: the logo spans both lines, with the tagline under the name.
   */
  brand: {
    display: 'grid',
    gridTemplateColumns: 'auto auto',
    gridTemplateAreas: { xs: '"logo name" "tagline tagline"', sm: '"logo name" "logo tagline"' },
    alignItems: 'center',
    columnGap: 0.75,
    rowGap: { xs: 0.25, sm: 0 },
    borderRadius: 1,
    flexShrink: 0,
    minWidth: sizes.touchTargetMin,
  },
  logoMark: { gridArea: 'logo', width: sizes.logoMark, height: sizes.logoMark, display: 'block' },
  brandName: {
    gridArea: 'name',
    alignSelf: { sm: 'end' },
    display: 'block',
    textAlign: 'left',
    whiteSpace: 'nowrap',
    typography: { xs: 'subtitle1', sm: 'h5' },
    lineHeight: { xs: 1, sm: 1.05 },
    // "info" above "now" on phones, side by side from tablets up.
    '& > .MuiBox-root': {
      display: { xs: 'inline-flex', sm: 'inline' },
      flexDirection: 'column',
      alignItems: 'flex-start',
    },
  },
  // Small and slightly spaced, in dark yellow so it stands out on the dark header in every theme.
  tagline: {
    gridArea: 'tagline',
    alignSelf: 'start',
    justifySelf: { xs: 'center', sm: 'start' },
    display: 'block',
    mt: { xs: 0, sm: 0.375 },
    fontSize: { xs: '0.5625rem', sm: '0.6875rem' },
    fontWeight: fontWeight.semibold,
    letterSpacing: '0.06em',
    lineHeight: 1.1,
    whiteSpace: 'nowrap',
    color: brandColors.tagline,
  },
  navSpace: { flex: '1 1 0', minWidth: 0 },
  nav: (fullMenuFrom: Breakpoint) => ({ display: { xs: 'none', [fullMenuFrom]: 'block' } }),
} satisfies StyleSheet

export const startupScreenStyles = {
  root: { minHeight: '100dvh', alignItems: 'center', justifyContent: 'center' },
} satisfies StyleSheet

export const textSizeControlStyles = {
  root: {
    alignItems: 'center',
    flexShrink: 0,
    border: 1,
    borderColor: 'currentcolor',
    borderRadius: radii.pill,
    '& .MuiIconButton-root': { minWidth: { xs: 28, sm: 36 }, minHeight: 36, p: 0.25 },
    '& .MuiIconButton-root.Mui-disabled': { color: 'inherit', opacity: 0.5 },
  },
} satisfies StyleSheet

export const tickerStyles = {
  root: { bgcolor: 'header.main', color: 'header.contrastText' },
  row: { alignItems: 'center', py: 1 },
  track: { minWidth: 0, flex: 1 },
  message: { pr: 5 },
} satisfies StyleSheet

/** Space above the feed side menu: the header and the search bar. */
const feedSidebarTop = layout.siteHeaderHeight + layout.feedToolbarHeight

export const feedLayoutStyles = {
  categoriesButton: { display: { lg: 'none' } },
  columns: { gap: 3 },
  sidebar: {
    display: { xs: 'none', lg: 'block' },
    position: 'sticky',
    top: feedSidebarTop,
    width: layout.feedSidebarWidth,
    flexShrink: 0,
    alignSelf: 'flex-start',
    maxHeight: `calc(100dvh - ${feedSidebarTop}px)`,
    overflowY: 'auto',
    py: 3,
  },
  sidebarCard: { p: 1 },
  content: { flex: 1, minWidth: 0 },
} satisfies StyleSheet

export const mainLayoutStyles = {
  root: { minHeight: '100dvh', display: 'flex', flexDirection: 'column' },
  // Bottom space keeps content clear of the phone navigation.
  main: { flexGrow: 1, pb: { xs: `calc(${layout.bottomNavSpace}px + env(safe-area-inset-bottom))`, md: 0 } },
} satisfies StyleSheet

export const themeMenuStyles = {
  /** Last in the header, at the top right. */
  button: { flexShrink: 0 },
  /** A small preview of a theme: its header colours with its accent as the ring. */
  swatch: (palette: ThemePalette) => ({
    width: 24,
    height: 24,
    flexShrink: 0,
    borderRadius: radii.round,
    background: palette.gradients.header,
    border: 3,
    borderColor: palette.secondary.main,
  }),
  icon: { minWidth: 40 },
  check: { pl: 2 },
  heading: { px: 1, pt: 2, pb: 0.5 },
  drawerItem: { minHeight: 48, borderRadius: 1, gap: 1.5 },
} satisfies StyleSheet
