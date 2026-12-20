import { keyframes } from '@mui/material/styles'
import type { Theme } from '@mui/material/styles'
import type { ResponsiveStyleValue } from '@mui/system'
import type { ToneName } from '../tones'
import { layout, lineHeight, motion, radii, sizes } from '../tokens'
import type { Style, StyleSheet } from './types'

/** Styles of the reusable App* components in src/components/common. */

export const appAvatarStyles = {
  root: (tone: ToneName, size: number, look: 'solid' | 'soft') => (theme: Theme) => {
    const { main, soft } = theme.palette.tones[tone]
    return {
      width: size,
      height: size,
      borderRadius: 1,
      color: look === 'solid' ? 'common.white' : main,
      bgcolor: look === 'solid' ? main : soft,
    }
  },
  icon: (size: number) => ({ fontSize: size * 0.62 }),
} satisfies StyleSheet

export const appChipStyles = {
  /** Chips that are buttons or links get a full-size touch target. */
  interactive: { height: sizes.touchTarget, borderRadius: radii.pill, px: 0.5 },
  unselectedToggle: { bgcolor: 'background.paper' },
  tone: (tone: ToneName) => (theme: Theme) => ({
    color: theme.palette.tones[tone].dark,
    bgcolor: theme.palette.tones[tone].soft,
  }),
} satisfies StyleSheet

export const appDatePickerStyles = {
  button: (compact: boolean) => ({
    bgcolor: 'primary.light',
    color: 'text.primary',
    borderRadius: radii.pill,
    minWidth: 0,
    flexShrink: 1,
    whiteSpace: 'normal',
    // Compact: line breaks in the text are kept, so a date can sit on two short lines.
    ...(compact && { px: 1, lineHeight: lineHeight.tight, whiteSpace: 'pre-line', flexShrink: 0 }),
  }),
  /** A small calendar page: the month in red and the day on one line, the year under them. */
  calendar: (theme: Theme) => ({
    flexShrink: 0,
    display: 'flex',
    flexDirection: 'column',
    minWidth: 64,
    px: 0.75,
    py: 0.5,
    overflow: 'hidden',
    borderRadius: radii.sm,
    border: 1,
    borderColor: 'divider',
    bgcolor: 'background.paper',
    color: 'text.primary',
    boxShadow: 1,
    lineHeight: 1.1,
    textAlign: 'center',
    '&.Mui-focusVisible': { outline: `2px solid ${theme.palette.primary.main}`, outlineOffset: 2 },
    '@media (hover: hover)': { '&:hover': { boxShadow: 3 } },
  }),
  /** Month and day: one line in one font and size. Capitals, so the month stands as tall as the digits. */
  calendarTop: {
    display: 'flex',
    alignItems: 'baseline',
    justifyContent: 'center',
    gap: 0.5,
    whiteSpace: 'nowrap',
    fontSize: '1rem',
    fontWeight: 'fontWeightBold',
    lineHeight: 1.2,
  },
  // Red text in every theme: the error colour is the red each theme keeps readable.
  calendarMonth: { color: 'error.main', textTransform: 'uppercase' },
  calendarYear: { fontSize: '0.6875rem', fontWeight: 'fontWeightMedium', color: 'text.secondary' },
} satisfies StyleSheet

export const appDrawerStyles = {
  paper: { width: '85%', maxWidth: layout.drawerWidth, borderRadius: radii.none },
  header: { alignItems: 'center', justifyContent: 'space-between', pl: 2, pr: 1, py: 1, borderBottom: 1, borderColor: 'divider' },
  body: { overflowY: 'auto', p: 1.5 },
} satisfies StyleSheet

export const appImageAdStyles = {
  root: { position: 'relative' },
  image: (height: ResponsiveStyleValue<number>): Style => ({ display: 'block', width: '100%', height, objectFit: 'cover' }),
  label: { position: 'absolute', top: { xs: 4, sm: 8 }, right: { xs: 4, sm: 8 }, pointerEvents: 'none', bgcolor: 'background.paper' },
} satisfies StyleSheet

export const appImageCarouselStyles = {
  root: { position: 'relative', overflow: 'hidden' },
  track: (current: number, reduceMotion: boolean) => ({
    display: 'flex',
    transform: `translateX(-${current * 100}%)`,
    transition: reduceMotion ? 'none' : `transform ${motion.slow}`,
  }),
  slide: { flex: '0 0 100%', minWidth: 0 },
  /** The ad fills the slide, so it loses its own card look. */
  slideAd: { borderRadius: radii.none, boxShadow: 'none', border: 0 },
  // Bottom right, clear of the message in the middle of the image.
  dots: { position: 'absolute', right: { xs: 2, sm: 8 }, bottom: 0, display: 'flex' },
  // A 24px target around a small dot.
  dotButton: { width: 24, height: 20, borderRadius: radii.round },
  dot: (active: boolean, reduceMotion: boolean) => ({
    width: active ? 18 : 8,
    height: 8,
    borderRadius: radii.pill,
    bgcolor: active ? 'secondary.main' : 'common.white',
    opacity: active ? 1 : 0.7,
    boxShadow: 1,
    transition: reduceMotion ? 'none' : `width ${motion.medium}`,
  }),
} satisfies StyleSheet

export const appLoaderStyles = {
  root: { alignItems: 'center', px: 3, py: 8 },
} satisfies StyleSheet

const marqueeSlide = keyframes({ to: { transform: 'translateX(calc(-100% / var(--copies)))' } })

export const appMarqueeStyles = {
  root: { overflow: 'hidden', '@media (prefers-reduced-motion: reduce)': { overflowX: 'auto' } },
  track: (duration: number, paused: boolean, copies: number) => ({
    display: 'flex',
    width: 'max-content',
    '--copies': copies,
    '@media (prefers-reduced-motion: no-preference)': {
      animation: `${marqueeSlide} ${duration}s linear infinite`,
      animationPlayState: paused ? 'paused' : 'running',
      '&:hover, &:focus-within': { animationPlayState: 'paused' },
    },
  }),
  copy: { display: 'flex' },
} satisfies StyleSheet

export const appStatTileStyles = {
  root: { height: '100%', px: 1.25, py: 0.75, border: 1, borderColor: 'divider', borderRadius: 1, bgcolor: 'background.default' },
  value: { m: 0, display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', columnGap: 1, rowGap: 0.25 },
  number: { overflowWrap: 'anywhere', fontVariantNumeric: 'tabular-nums' },
} satisfies StyleSheet

export const appTableStyles = {
  row: (highlighted: boolean) => ({
    '&:last-of-type td': { border: 0 },
    ...(highlighted && { bgcolor: 'secondary.light' }),
  }),
  /** Columns of long text wrap instead of widening the table. */
  wrapCell: { minWidth: 288 },
} satisfies StyleSheet

export const appTabsStyles = {
  indicator: { display: 'none' },
  list: { gap: 1 },
  denseList: { gap: 0.75 },
  tab: (iconOnTop: boolean) => ({
    minHeight: iconOnTop ? 68 : 48,
    minWidth: 84,
    px: 2,
    border: 1,
    borderColor: 'divider',
    borderRadius: 1,
    bgcolor: 'background.paper',
    color: 'text.primary',
    '&.Mui-selected': {
      bgcolor: 'primary.main',
      borderColor: 'primary.main',
      color: 'primary.contrastText',
    },
    '&.Mui-focusVisible': { boxShadow: 'inset 0 0 0 3px', color: 'secondary.main' },
  }),
  /** Less padding around the name; still tall enough to tap. */
  denseTab: { minHeight: 40, minWidth: 0, px: 1.5, py: 0.5 },
} satisfies StyleSheet

export const appTypographyStyles = {
  // MUI 9 no longer resolves theme paths in Typography's own `color` prop.
  color: (color: string) => ({ color }),
} satisfies StyleSheet

export const emptyStateStyles = {
  root: { alignItems: 'center', px: 3, py: 5, textAlign: 'center' },
  message: { maxWidth: layout.messageWidth },
  action: { pt: 1.5 },
} satisfies StyleSheet
