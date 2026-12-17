import type { StyleSheet } from './types'

/** Styles of the price screens (src/features/rates) and the calculators (src/features/calculator). */

/** Fills the space left in a row. */
const fill = { flex: 1, minWidth: 0 }

export const categoryPricesStyles = {
  list: { px: { xs: 1.75, md: 2 }, py: 1.75 },
} satisfies StyleSheet

export const categorySummaryCardStyles = {
  link: { display: 'flex', alignItems: 'center', gap: 1.5, p: 1.5 },
  body: fill,
  row: { justifyContent: 'space-between' },
  price: { flexShrink: 0, fontVariantNumeric: 'tabular-nums' },
} satisfies StyleSheet

export const dateNavigatorStyles = {
  /** 28px arrows: still above the 24px smallest touch target. */
  slimArrow: { p: 0.25, minWidth: 28, minHeight: 28 },
  narrow: { alignItems: 'center', minWidth: 0 },
  wide: { alignItems: 'center', maxWidth: 480, width: '100%', mx: 'auto' },
} satisfies StyleSheet

export const dayPriceCardStyles = {
  root: (color: 'success' | 'primary') => ({ p: 2, textAlign: 'center', bgcolor: `${color}.light`, height: '100%' }),
} satisfies StyleSheet

export const locationSelectsStyles = {
  icon: { mr: 0.5, display: { xs: 'none', sm: 'block' } },
} satisfies StyleSheet

export const placePriceFeedStyles = {
  // The minimum height keeps the scroll position while another place loads.
  root: { minHeight: '100dvh' },
  // Two columns of bordered categories on desktops, one plain list elsewhere.
  categories: {
    columnCount: { lg: 2 },
    columnGap: 2,
    p: { lg: 2 },
    '& > section': {
      breakInside: 'avoid',
      mb: { lg: 2 },
      border: { lg: 1 },
      borderColor: { lg: 'divider' },
      borderRadius: { lg: 1 },
      overflow: 'hidden',
    },
  },
  footer: { px: 2, pb: 2 },
} satisfies StyleSheet

export const priceChangeStyles = {
  root: (color: 'success' | 'error' | 'text') => ({
    fontVariantNumeric: 'tabular-nums',
    color: color === 'text' ? 'text.secondary' : `${color}.main`,
    bgcolor: color === 'text' ? 'action.hover' : `${color}.light`,
    '& .MuiChip-icon': { color: 'inherit' },
  }),
} satisfies StyleSheet

export const priceChartStyles = {
  root: { '& .MuiLineChart-area': { opacity: 0.15 } },
} satisfies StyleSheet

export const rateSummaryCardStyles = {
  root: { p: 2, bgcolor: 'primary.light' },
  row: { alignItems: 'center' },
  body: fill,
  change: { alignItems: 'center' },
} satisfies StyleSheet

export const subCategoryPricesStyles = {
  heading: { mb: 0.75 },
  tiles: { m: 0 },
} satisfies StyleSheet

export const updatedBarStyles = {
  root: { alignItems: 'center', pl: 1.5, pr: 0.5, py: 0.5, borderRadius: 1, bgcolor: 'primary.light' },
  text: { flex: 1 },
} satisfies StyleSheet

export const calculatorPanelStyles = {
  inputs: { p: 2, height: '100%' },
  title: { mb: 2 },
  result: { p: 2, height: '100%', bgcolor: 'primary.light' },
  value: { overflowWrap: 'anywhere' },
  details: { m: 0, mt: 2 },
  note: { mt: 2 },
} satisfies StyleSheet

export const choiceChipsStyles = {
  root: { flexWrap: 'wrap', gap: 1 },
} satisfies StyleSheet

export const converterStyles = {
  swap: { alignSelf: 'flex-start', maxWidth: '100%', whiteSpace: 'normal' },
} satisfies StyleSheet
