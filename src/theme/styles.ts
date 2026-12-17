import type { SxProps, Theme } from '@mui/material/styles'
import { layout, sizes } from './tokens'

/**
 * Every component style of the panel. Components pass these to `sx` and hold no style values of their own.
 * The values come from the theme (`'text.secondary'`, spacing units) and from `./tokens.ts`.
 */
type StyleSheet = Record<string, SxProps<Theme>>

export const appLoaderStyles = {
  root: { alignItems: 'center', px: 3, py: 8 },
  fullScreen: { minHeight: '100vh', justifyContent: 'center', py: 0 },
} satisfies StyleSheet

export const loginPageStyles = {
  root: {
    minHeight: '100vh',
    display: 'grid',
    placeItems: 'center',
    p: 2,
    background: (theme) => theme.palette.gradients.header,
  },
  card: { width: '100%', maxWidth: layout.loginWidth },
  content: { p: { xs: 3, sm: 4 }, '&:last-child': { pb: { xs: 3, sm: 4 } } },
  heading: { alignItems: 'center', textAlign: 'center', mb: 3 },
  logo: { display: 'block', width: '100%', maxWidth: 280, height: 'auto' },
  notice: { mb: 2.5 },
} satisfies StyleSheet

export const adminLayoutStyles = {
  root: { display: 'flex', minHeight: '100vh', bgcolor: 'background.default' },
  appBar: {
    zIndex: (theme) => theme.zIndex.drawer + 1,
    bgcolor: 'header.main',
    color: 'header.contrastText',
  },
  menuButton: { mr: 1, display: { md: 'none' } },
  brandIcon: { width: 32, height: 32, mr: 1, flexShrink: 0, display: 'block' },
  brand: { flexGrow: 1 },
  avatar: { width: 32, height: 32, bgcolor: 'secondary.main', color: 'secondary.contrastText', typography: 'subtitle2' },
  account: { px: 2, py: 1, display: 'flex', flexDirection: 'column' },
  drawer: {
    '& .MuiDrawer-paper': { width: layout.drawerWidth, boxSizing: 'border-box' },
  },
  drawerTemporary: { display: { xs: 'block', md: 'none' } },
  drawerPermanent: { display: { xs: 'none', md: 'block' }, width: layout.drawerWidth, flexShrink: 0 },
  navList: { p: 1 },
  navItem: {
    borderRadius: 1,
    '&.active': {
      bgcolor: 'primary.light',
      color: 'primary.main',
      '& .MuiListItemIcon-root': { color: 'primary.main' },
    },
  },
  navIcon: { minWidth: 40 },
  main: { flexGrow: 1, minWidth: 0, p: { xs: 2, md: 3 } },
} satisfies StyleSheet

export const statCardStyles = {
  root: { height: '100%' },
  row: { alignItems: 'center' },
  icon: {
    display: 'grid',
    placeItems: 'center',
    flexShrink: 0,
    width: sizes.statIcon,
    height: sizes.statIcon,
    borderRadius: 1,
    bgcolor: 'primary.light',
    color: 'primary.main',
  },
  text: { minWidth: 0 },
  value: { fontVariantNumeric: 'tabular-nums' },
  change: { alignItems: 'center', mt: 1.5 },
} satisfies StyleSheet

export const recentActivityStyles = {
  empty: { alignItems: 'center', textAlign: 'center', py: 4 },
} satisfies StyleSheet

export const pageHeaderStyles = {
  root: { justifyContent: 'space-between', alignItems: { xs: 'flex-start', sm: 'center' } },
  titleRow: { alignItems: 'center' },
  actions: { flexShrink: 0 },
} satisfies StyleSheet

export const appDialogStyles = {
  /** Keeps the dialog's own scrolling: the title and buttons stay, the content scrolls. */
  body: { display: 'flex', flexDirection: 'column', minHeight: 0, flex: '1 1 auto' },
  title: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 1, pr: 1 },
  close: { color: 'text.secondary' },
  actions: { px: 3, py: 2, gap: 1 },
} satisfies StyleSheet

export const appTableStyles = {
  row: { '&:last-of-type td': { border: 0 } },
  /** Columns of long text wrap instead of widening the table. */
  wrapCell: { minWidth: 240, maxWidth: 420 },
  emptyCell: { py: 6, textAlign: 'center' },
} satisfies StyleSheet

export const statusSwitchStyles = {
  switch: { mr: 0, whiteSpace: 'nowrap', '& .MuiFormControlLabel-label': { typography: 'body2' } },
} satisfies StyleSheet

export const recordFiltersStyles = {
  root: { p: 2, borderBottom: 1, borderColor: 'divider' },
  search: { flex: { md: 1 } },
  select: { width: { xs: '100%', md: 180 }, flexShrink: 0 },
} satisfies StyleSheet

export const listPageStyles = {
  card: { overflow: 'hidden' },
  code: { fontFamily: 'monospace', color: 'text.secondary', whiteSpace: 'nowrap' },
  note: { ml: 0.5 },
  filter: { width: { xs: '100%', md: 240 }, flexShrink: 0 },
  /** Figures line up in a column. */
  number: { fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap' },
  /** Long text shown on two lines at most. */
  clamp: { display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' },
  /** Icon buttons side by side in the Actions column. */
  rowActions: { display: 'flex', justifyContent: 'flex-end', gap: 0.5 },
} satisfies StyleSheet

export const categoryIconStyles = {
  /** Colours come from the category's tone, set by the component. */
  badge: {
    display: 'grid',
    placeItems: 'center',
    flexShrink: 0,
    width: sizes.categoryIcon,
    height: sizes.categoryIcon,
    borderRadius: 1,
    '& .MuiSvgIcon-root': { fontSize: 22 },
  },
  nameCell: { alignItems: 'center', minWidth: 0 },
  nameText: { minWidth: 0 },
} satisfies StyleSheet

export const categoryLookFieldsStyles = {
  row: { alignItems: { sm: 'flex-start' } },
  icon: { flex: 1, minWidth: 0 },
  color: { width: { xs: '100%', sm: 200 }, flexShrink: 0 },
  option: { alignItems: 'center', minWidth: 0 },
  code: { fontFamily: 'monospace' },
  swatch: { width: sizes.swatch, height: sizes.swatch, borderRadius: '50%', flexShrink: 0 },
  preview: { alignItems: 'center', p: 1.5, borderRadius: 1, border: 1, borderColor: 'divider' },
} satisfies StyleSheet

export const appImageUploadStyles = {
  label: { mb: 1 },
  row: { alignItems: { sm: 'center' } },
  preview: {
    display: 'grid',
    placeItems: 'center',
    flexShrink: 0,
    width: { xs: '100%', sm: sizes.adPreview.width },
    height: sizes.adPreview.height,
    overflow: 'hidden',
    borderRadius: 1,
    border: 1,
    borderStyle: 'dashed',
    borderColor: 'divider',
    bgcolor: 'action.hover',
  },
  previewError: { borderColor: 'error.main' },
  image: { width: '100%', height: '100%', objectFit: 'cover', display: 'block' },
  actions: { alignItems: 'flex-start' },
} satisfies StyleSheet

export const adThumbStyles = {
  root: { alignItems: 'center', minWidth: 0 },
  image: {
    width: sizes.adThumb.width,
    height: sizes.adThumb.height,
    flexShrink: 0,
    objectFit: 'cover',
    display: 'block',
    borderRadius: 0.5,
    border: 1,
    borderColor: 'divider',
  },
  card: {
    display: 'grid',
    placeItems: 'center',
    width: sizes.adThumb.width,
    height: sizes.adThumb.height,
    flexShrink: 0,
    px: 0.5,
    borderRadius: 0.5,
    bgcolor: 'secondary.light',
    color: 'secondary.dark',
    textAlign: 'center',
    typography: 'caption',
    fontWeight: 600,
    lineHeight: 1.1,
    overflow: 'hidden',
  },
  text: { minWidth: 0 },
} satisfies StyleSheet

export const adFormStyles = {
  section: { pt: 0.5 },
  positions: { display: 'grid', gridTemplateColumns: { sm: '1fr 1fr' }, columnGap: 2 },
} satisfies StyleSheet

export const adsPageStyles = {
  positions: { maxWidth: 220 },
  count: { display: 'block' },
  clicks: { fontVariantNumeric: 'tabular-nums', fontWeight: 600 },
  total: { px: 2, py: 1.5, borderTop: 1, borderColor: 'divider' },
} satisfies StyleSheet

export const serpPreviewStyles = {
  root: { m: 0 },
  result: { mt: 0.5, p: 2, borderRadius: 1, border: 1, borderColor: 'divider', bgcolor: 'background.paper' },
  url: { color: 'text.secondary', overflowWrap: 'anywhere' },
  // Search results' own look: a larger blue title, grey text.
  title: { color: '#1a0dab', fontSize: '1.125rem', lineHeight: 1.3, my: 0.25, overflowWrap: 'anywhere' },
  description: { color: 'text.secondary', overflowWrap: 'anywhere' },
} satisfies StyleSheet

export const placeholderChipsStyles = {
  root: { alignItems: 'center', flexWrap: 'wrap', rowGap: 1 },
  chip: { fontFamily: 'monospace' },
} satisfies StyleSheet

export const seoFormStyles = {
  robots: { display: 'grid', gridTemplateColumns: { sm: '1fr 1fr' }, columnGap: 2 },
} satisfies StyleSheet

export const seoPageStyles = {
  page: { minWidth: 160 },
  title: { maxWidth: 320 },
  chips: { flexWrap: 'wrap', gap: 0.5 },
  missing: { px: 2, py: 1.5, borderTop: 1, borderColor: 'divider' },
} satisfies StyleSheet
