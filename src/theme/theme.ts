import { createTheme, responsiveFontSizes } from '@mui/material/styles'
import { breakpoints, fontFamily, fontSize, fontWeight, lineHeight, radii, sizes } from './tokens'

declare module '@mui/material/styles' {
  interface Palette {
    header: { main: string; contrastText: string; selected: string }
    gradients: { header: string }
  }
  interface PaletteOptions {
    header: { main: string; contrastText: string; selected: string }
    gradients: { header: string }
  }
}

const shadows = { card: '0 2px 10px rgba(6, 43, 99, 0.05)' }

/** The admin panel's theme: the main app's Classic Blue colours, and its fonts and sizes from `tokens.ts`. */
const baseTheme = createTheme({
  cssVariables: { cssVarPrefix: 'bpa' },
  breakpoints: { values: breakpoints },
  shape: { borderRadius: radii.md },
  palette: {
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
    gradients: { header: 'linear-gradient(160deg, #062B63 0%, #0A3F8C 60%, #0A4FB5 100%)' },
  },
  // The only place that sets font families, sizes and weights.
  typography: {
    fontFamily: fontFamily.base,
    fontWeightRegular: fontWeight.regular,
    fontWeightMedium: fontWeight.medium,
    fontWeightBold: fontWeight.bold,
    h1: { fontSize: fontSize['4xl'], fontWeight: fontWeight.bold, lineHeight: lineHeight.tight },
    h2: { fontSize: fontSize['3xl'], fontWeight: fontWeight.bold, lineHeight: lineHeight.tight },
    h3: { fontSize: fontSize['2xl'], fontWeight: fontWeight.semibold, lineHeight: 1.25 },
    h4: { fontSize: fontSize.xl, fontWeight: fontWeight.semibold, lineHeight: lineHeight.snug },
    h5: { fontSize: fontSize.lg, fontWeight: fontWeight.semibold, lineHeight: 1.35 },
    h6: { fontSize: fontSize.md, fontWeight: fontWeight.semibold, lineHeight: lineHeight.normal },
    subtitle1: { fontSize: fontSize.md, fontWeight: fontWeight.medium, lineHeight: lineHeight.normal },
    subtitle2: { fontSize: fontSize.sm, fontWeight: fontWeight.medium, lineHeight: lineHeight.normal },
    body1: { fontSize: fontSize.md, fontWeight: fontWeight.regular, lineHeight: lineHeight.relaxed },
    body2: { fontSize: fontSize.sm, fontWeight: fontWeight.regular, lineHeight: 1.45 },
    button: { fontSize: fontSize.sm, fontWeight: fontWeight.medium, textTransform: 'none' },
    caption: { fontSize: fontSize.xs, fontWeight: fontWeight.regular, lineHeight: lineHeight.normal },
    overline: { fontSize: fontSize.xs, fontWeight: fontWeight.semibold, lineHeight: 1.6 },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        html: { WebkitTextSizeAdjust: '100%' },
        ul: { listStyle: 'none', margin: 0, padding: 0 },
      },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: { root: { minHeight: sizes.touchTarget, whiteSpace: 'nowrap' } },
    },
    MuiIconButton: { styleOverrides: { root: { minWidth: sizes.touchTarget, minHeight: sizes.touchTarget } } },
    MuiCard: {
      defaultProps: { variant: 'outlined' },
      styleOverrides: { root: { borderRadius: radii.lg, boxShadow: shadows.card } },
    },
    MuiTextField: { defaultProps: { fullWidth: true } },
    MuiOutlinedInput: {
      styleOverrides: {
        root: ({ theme: t }) => ({ backgroundColor: t.palette.background.paper }),
      },
    },
    MuiTooltip: { styleOverrides: { tooltip: ({ theme: t }) => t.typography.caption } },
  },
})

/** Headings above 16px get a little smaller on tablets and phones. */
export const theme = responsiveFontSizes(baseTheme)
