import type { Theme } from '@mui/material/styles'
import type { ToneName } from '../tones'
import { layout, sizes } from '../tokens'
import type { Style, StyleSheet } from './types'

/** Styles of the live data screens: src/features/user. */

/** Fills the space left in a row. */
const fill = { flex: 1, minWidth: 0 }

export const categoryFeedStyles = {
  viewToggle: { display: { xs: 'none', md: 'inline-flex' } },
} satisfies StyleSheet

export const categoryGridStyles = {
  root: { p: 2 },
  header: { alignItems: 'center', flexWrap: 'wrap', columnGap: 1 },
  toggle: { ml: 'auto' },
} satisfies StyleSheet

export const categoryNavStyles = {
  item: { mb: 0.5 },
  link: { gap: 1.5, px: 1, py: 0.75, borderRadius: 1 },
} satisfies StyleSheet

export const categoryTileStyles = {
  root: (tone: ToneName) => (theme: Theme) => ({ height: '100%', bgcolor: theme.palette.tones[tone].soft }),
  /** `compact` puts the icon beside the text; `small` does so only on desktops. */
  link: (compact: boolean, small: boolean) => ({
    height: '100%',
    display: 'flex',
    flexDirection: compact ? 'row' : small ? { xs: 'column', lg: 'row' } : 'column',
    alignItems: 'center',
    // Small tiles start at the top, so icons line up even if a name wraps.
    justifyContent: small ? 'flex-start' : 'center',
    gap: small ? { xs: 0.5, lg: 1 } : 1,
    px: compact ? 1.5 : small ? { xs: 0, lg: 1.5 } : 0.25,
    py: compact || small ? 1 : 1.5,
    textAlign: compact ? 'left' : small ? { xs: 'center', lg: 'left' } : 'center',
  }),
  // Four tiles across a phone only leave room for the caption size.
  name: (small: boolean): Style => ({
    typography: small ? { xs: 'caption', sm: 'subtitle2' } : undefined,
    overflowWrap: 'anywhere',
    hyphens: 'auto',
  }),
  /** The line under the name; hidden for now. */
  caption: (tone: ToneName) => (theme: Theme) => ({ color: theme.palette.tones[tone].dark }),
} satisfies StyleSheet

export const categoryTilesStyles = {
  grid: {},
  strip: { flexWrap: 'nowrap', overflowX: 'auto', py: 0.5 },
  small: {
    display: 'grid',
    // 4.9rem holds the longest name at any text size; 21% stops a fifth column.
    gridTemplateColumns: {
      xs: 'repeat(auto-fill, minmax(max(4.9rem, 21%), 1fr))',
      // Desktop tiles have the icon beside the name.
      lg: 'repeat(auto-fill, minmax(max(10.5rem, 21%), 1fr))',
    },
  },
  item: { flexShrink: 0 },
  /** Full-width content on its own row: the tiles after it flow on to the rows below. */
  insert: (afterRows: number) => ({ gridColumn: '1 / -1', gridRow: afterRows + 1, minWidth: 0 }),
} satisfies StyleSheet

export const featuredAdsStyles = {
  root: { minWidth: 0 },
} satisfies StyleSheet

export const feedHeaderStyles = {
  root: { alignItems: 'center', p: 2, borderBottom: 1, borderColor: 'divider' },
  body: fill,
  titleRow: { alignItems: 'center', flexWrap: 'wrap', columnGap: 1 },
  title: { minWidth: 0, overflowWrap: 'anywhere' },
  subtitle: { overflowWrap: 'anywhere' },
} satisfies StyleSheet

export const feedSectionHeaderStyles = {
  root: {
    display: 'flex',
    justifyContent: 'space-between',
    minHeight: sizes.touchTarget,
    px: 2,
    bgcolor: 'primary.light',
    '&:hover': { color: 'primary.main' },
  },
} satisfies StyleSheet

export const filterChipsStyles = {
  root: { overflowX: 'auto', px: 2, py: 1, borderBottom: 1, borderColor: 'divider', bgcolor: 'background.default' },
  /** Less padding around the name, as on the price pages' item buttons; still tall enough to tap. */
  chip: { flexShrink: 0, height: 40, px: 0, '& .MuiChip-label': { px: 1.25 } },
} satisfies StyleSheet

export const highlightStyles = {
  mark: { bgcolor: 'secondary.main', color: 'secondary.contrastText' },
} satisfies StyleSheet

export const marketCardStyles = {
  metrics: { m: 0 },
} satisfies StyleSheet

export const offerCardStyles = {
  root: { width: 288, mr: 1.25 },
  link: { height: '100%', p: 1.5 },
  top: { alignItems: 'center', justifyContent: 'space-between', mb: 0.75 },
} satisfies StyleSheet

export const offerStripStyles = {
  root: (theme: Theme) => ({ pb: 2, color: 'header.contrastText', background: theme.palette.gradients.header }),
  header: { alignItems: 'center', flexWrap: 'wrap', px: 2, py: 1 },
  title: { flex: '1 1 auto' },
  pause: { flexShrink: 1, whiteSpace: 'normal' },
} satisfies StyleSheet

export const quickLinksStyles = {
  root: { overflowX: 'auto', pb: 0.5 },
} satisfies StyleSheet

export const recordHeadingStyles = {
  root: { alignItems: 'flex-start' },
  body: fill,
  badges: { flexWrap: 'wrap', alignItems: 'center', gap: 0.75, mb: 0.5 },
  title: { overflowWrap: 'anywhere' },
} satisfies StyleSheet

export const recordListStyles = {
  table: { display: { xs: 'none', md: 'block' } },
  /** Stacked cards on phones; a card grid at md+, unless the table is shown there. */
  cards: (tableShown: boolean) => ({
    display: { xs: 'block', md: tableShown ? 'none' : 'grid' },
    gridTemplateColumns: { md: 'repeat(2, minmax(0, 1fr))', lg: 'repeat(3, minmax(0, 1fr))', xl: 'repeat(4, minmax(0, 1fr))' },
    gap: 1.5,
    p: { md: 2 },
    '& > li + li': { borderTop: { xs: 1, md: 0 }, borderColor: { xs: 'divider' } },
  }),
} satisfies StyleSheet

export const recordShellStyles = {
  /** `background` is a theme colour, e.g. "success.light". */
  root: (background: string) => ({
    height: '100%',
    p: 1.75,
    border: { md: 1 },
    borderColor: { md: 'divider' },
    borderRadius: { md: 1 },
    bgcolor: background,
  }),
} satisfies StyleSheet

export const savedListStyles = {
  category: { mb: 0.5 },
} satisfies StyleSheet

export const scrollProgressStyles = {
  root: (theme: Theme) => ({
    '& .MuiLinearProgress-bar': {
      background: theme.palette.gradients.progress,
      transition: 'none',
    },
  }),
} satisfies StyleSheet

export const searchBarStyles = {
  root: fill,
  input: { minHeight: 40, pr: 0.5 },
  icon: { mr: 1 },
  clear: { p: 0.5, minWidth: sizes.touchTargetMin, minHeight: sizes.touchTargetMin },
  scope: { minWidth: sizes.touchTarget, minHeight: 30, py: 0.25 },
} satisfies StyleSheet

export const toolbarStyles = {
  // Sticks under the site header.
  root: { position: 'sticky', top: layout.siteHeaderHeight, zIndex: 'appBar' },
  row: { py: 1, alignItems: 'center' },
} satisfies StyleSheet
