import type { StyleSheet } from './types'

/** Styles of the screens in src/pages. */

/**
 * One row: the date in a quarter from tablets up (at least 240px, so it stays readable), only as wide as it needs
 * on phones; the rest of the row beside it.
 */
const dateRow = {
  display: 'grid',
  gridTemplateColumns: { xs: 'auto minmax(0, 1fr)', md: 'minmax(240px, 1fr) minmax(0, 3fr)' },
  gap: { xs: 1, sm: 2 },
  alignItems: 'center',
}

export const homePageStyles = {
  dateRow,
} satisfies StyleSheet

export const citiesPageStyles = {
  dateRow,
} satisfies StyleSheet

export const stateRatesPageStyles = {
  dateRow,
  cityLink: { display: 'inline-flex', alignItems: 'center', gap: 0.75, minHeight: 32 },
} satisfies StyleSheet

export const statesPageStyles = {
  searchIcon: { mr: 1 },
  state: { gap: 2, minHeight: 64 },
  name: { flex: 1 },
} satisfies StyleSheet

export const trendsPageStyles = {
  chartCard: { p: 2 },
  chartHeader: { alignItems: 'center', mb: 1 },
  title: { flex: 1 },
  detailsHeader: { alignItems: 'center', p: 2 },
} satisfies StyleSheet

export const settingsPageStyles = {
  card: { p: 2 },
  heading: { mb: 0.5 },
  hint: { mb: 1.5 },
  /** The theme list brings its own heading; this lines it up with the other cards. */
  themeList: { mx: -1 },
  actions: { flexWrap: 'wrap', gap: 1, mt: 1.5 },
  locationRow: { alignItems: 'center', gap: 1 },
  grow: { flex: 1, minWidth: 0 },
} satisfies StyleSheet

export const infoPageStyles = {
  card: { p: { xs: 2, sm: 3 } },
  updated: { mb: 2 },
  section: { '& + &': { mt: 3 } },
  heading: { mb: 1 },
  paragraph: { mb: 1.25, '&:last-child': { mb: 0 } },
  // The theme takes the bullets off lists; these are text, so they get them back.
  list: { mb: 1.25, pl: 3, listStyle: 'disc', '& li + li': { mt: 0.5 }, '&:last-child': { mb: 0 } },
} satisfies StyleSheet

export const contactPageStyles = {
  card: { p: { xs: 2, sm: 3 } },
  intro: { mb: 2 },
  form: { maxWidth: 640 },
  actions: { alignItems: 'center', flexWrap: 'wrap', gap: 1.5 },
} satisfies StyleSheet
