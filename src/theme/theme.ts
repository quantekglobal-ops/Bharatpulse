import { alpha, createTheme, responsiveFontSizes } from '@mui/material/styles'
import { tones } from './tones'

interface Gradients {
  header: string
  progress: string
}

declare module '@mui/material/styles' {
  interface Palette {
    tones: typeof tones
    gradients: Gradients
  }
  interface PaletteOptions {
    tones: typeof tones
    gradients: Gradients
  }
}

const NAVY = '#062B63'
const BLUE = '#0A4FB5'
const ORANGE = '#F59E0B'

const baseTheme = createTheme({
  breakpoints: { values: { xs: 0, sm: 600, md: 900, lg: 1200, xl: 1536 } },
  shape: { borderRadius: 12 },
  palette: {
    mode: 'light',
    primary: { main: BLUE, dark: NAVY, light: '#E8F0FE', contrastText: '#FFFFFF' },
    secondary: { main: ORANGE, dark: '#B45309', light: '#FFF4DC', contrastText: NAVY },
    success: { main: '#15803D', light: '#E6F7EB', contrastText: '#FFFFFF' },
    error: { main: '#B91C1C', light: '#FDECEC', contrastText: '#FFFFFF' },
    warning: { main: '#B45309', light: '#FFF6E5', contrastText: '#FFFFFF' },
    info: { main: '#0369A1', light: '#E8F4FD', contrastText: '#FFFFFF' },
    text: { primary: '#0B1F44', secondary: '#54627C' },
    background: { default: '#F5F8FD', paper: '#FFFFFF' },
    divider: '#DFE7F3',
    tones,
    gradients: {
      header: `linear-gradient(160deg, ${NAVY} 0%, #0A3F8C 60%, ${BLUE} 100%)`,
      progress: `linear-gradient(90deg, ${BLUE}, ${ORANGE})`,
    },
  },
  // The only place that sets font families, sizes and weights.
  typography: {
    fontFamily: 'Roboto, Arial, sans-serif',
    fontWeightRegular: 400,
    fontWeightMedium: 500,
    fontWeightBold: 700,
    h1: { fontSize: '2rem', fontWeight: 700, lineHeight: 1.2 },
    h2: { fontSize: '1.75rem', fontWeight: 700, lineHeight: 1.2 },
    h3: { fontSize: '1.5rem', fontWeight: 600, lineHeight: 1.25 },
    h4: { fontSize: '1.25rem', fontWeight: 600, lineHeight: 1.3 },
    h5: { fontSize: '1.125rem', fontWeight: 600, lineHeight: 1.35 },
    h6: { fontSize: '1rem', fontWeight: 600, lineHeight: 1.4 },
    subtitle1: { fontSize: '1rem', fontWeight: 500, lineHeight: 1.4 },
    subtitle2: { fontSize: '0.875rem', fontWeight: 500, lineHeight: 1.4 },
    body1: { fontSize: '1rem', fontWeight: 400, lineHeight: 1.5 },
    body2: { fontSize: '0.875rem', fontWeight: 400, lineHeight: 1.45 },
    button: { fontSize: '0.875rem', fontWeight: 500, textTransform: 'none' },
    caption: { fontSize: '0.75rem', fontWeight: 400, lineHeight: 1.4 },
    overline: { fontSize: '0.75rem', fontWeight: 600, lineHeight: 1.6 },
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
      styleOverrides: {
        root: ({ theme: t }) => ({
          ...t.typography.button,
          minHeight: 44,
          whiteSpace: 'nowrap',
          flexShrink: 0,
        }),
      },
    },
    MuiIconButton: { styleOverrides: { root: { minWidth: 44, minHeight: 44 } } },
    MuiContainer: { defaultProps: { maxWidth: 'xl' } },
    MuiCard: {
      defaultProps: { variant: 'outlined' },
      styleOverrides: {
        root: ({ theme: t }) => ({
          borderRadius: 16,
          boxShadow: `0 2px 10px ${alpha(t.palette.primary.dark, 0.05)}`,
          // Cards that are links lift a little under a mouse.
          '@media (hover: hover)': {
            transition: t.transitions.create(['border-color', 'box-shadow'], { duration: t.transitions.duration.shorter }),
            '&:has(> a:hover)': {
              borderColor: t.palette.primary.main,
              boxShadow: `0 6px 20px ${alpha(t.palette.primary.dark, 0.16)}`,
            },
          },
        }),
      },
    },
    MuiTextField: { defaultProps: { fullWidth: true } },
    MuiOutlinedInput: {
      styleOverrides: {
        root: ({ theme: t }) => ({ backgroundColor: t.palette.background.paper }),
      },
    },
    MuiChip: {
      styleOverrides: {
        root: ({ theme: t }) => ({
          fontSize: t.typography.button.fontSize,
          fontWeight: t.typography.button.fontWeight,
          '&.MuiChip-sizeSmall': { fontSize: t.typography.caption.fontSize },
        }),
      },
    },
    MuiTooltip: { styleOverrides: { tooltip: ({ theme: t }) => t.typography.caption } },
    MuiBottomNavigationAction: {
      styleOverrides: {
        label: ({ theme: t }) => ({
          ...t.typography.caption,
          // Long words of other languages wrap.
          maxWidth: '100%',
          lineHeight: 1.2,
          overflowWrap: 'anywhere',
          // All labels share one row, so enlarged text stops growing where they would no longer fit.
          '&, &.Mui-selected': { fontSize: `min(${t.typography.caption.fontSize}, 3.75vw)` },
        }),
      },
    },
    MuiTableCell: {
      styleOverrides: {
        root: ({ theme: t }) => ({
          borderColor: t.palette.divider,
          padding: t.spacing(1.25, 1.5),
          fontVariantNumeric: 'tabular-nums',
        }),
        head: ({ theme: t }) => ({
          fontWeight: t.typography.subtitle2.fontWeight,
          backgroundColor: t.palette.primary.light,
        }),
      },
    },
  },
})

/** Headings above 16px get a little smaller on tablets and phones. */
export const theme = responsiveFontSizes(baseTheme)
