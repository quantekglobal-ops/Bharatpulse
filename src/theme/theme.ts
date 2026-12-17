import { createTheme, responsiveFontSizes } from '@mui/material/styles'
import type { Theme } from '@mui/material/styles'
import { DEFAULT_THEME, palettes } from './palettes'
import type { ThemeName, ThemePalette, Tones } from './palettes'
import { breakpoints, fontFamily, fontSize, fontWeight, lineHeight, radii, sizes } from './tokens'

declare module '@mui/material/styles' {
  interface Palette {
    tones: Tones
    gradients: ThemePalette['gradients']
    header: ThemePalette['header']
    glass?: ThemePalette['glass']
  }
  interface PaletteOptions {
    tones: Tones
    gradients: ThemePalette['gradients']
    header: ThemePalette['header']
    glass?: ThemePalette['glass']
  }
}

/**
 * Builds the MUI theme of one palette. Colours come from `palettes.ts`, everything else from `tokens.ts`;
 * this file only says where they go. Every value is also a CSS variable on the page, e.g.
 * `var(--bp-palette-primary-main)`.
 */
function createAppTheme(themePalette: ThemePalette): Theme {
  const { mode, primary, secondary, success, error, warning, info, text, background, divider } = themePalette
  const { header, gradients, tones, shadows, glass } = themePalette
  const baseTheme = createTheme({
    cssVariables: { cssVarPrefix: 'bp' },
    breakpoints: { values: breakpoints },
    shape: { borderRadius: radii.md },
    palette: { mode, primary, secondary, success, error, warning, info, text, background, divider, header, gradients, tones, glass },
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
          // Gradient themes: the gradient stays put while the page scrolls over it.
          ...(gradients.page && {
            body: { backgroundImage: gradients.page, backgroundAttachment: 'fixed', minHeight: '100vh' },
          }),
          ul: { listStyle: 'none', margin: 0, padding: 0 },
        },
      },
      MuiButton: {
        defaultProps: { disableElevation: true },
        styleOverrides: {
          root: ({ theme: t }) => ({
            ...t.typography.button,
            minHeight: sizes.touchTarget,
            whiteSpace: 'nowrap',
            flexShrink: 0,
          }),
        },
      },
      MuiIconButton: { styleOverrides: { root: { minWidth: sizes.touchTarget, minHeight: sizes.touchTarget } } },
      MuiContainer: { defaultProps: { maxWidth: 'xl' } },
      // Glass themes: every surface is a pane of frosted glass.
      ...(glass && {
        MuiPaper: {
          styleOverrides: {
            root: {
              backdropFilter: glass.blur,
              WebkitBackdropFilter: glass.blur,
              '&.MuiPopover-paper, &.MuiDialog-paper, &.MuiDrawer-paper': { backgroundColor: glass.overlay },
            },
            outlined: { borderColor: glass.border },
          },
        },
      }),
      MuiCard: {
        defaultProps: { variant: 'outlined' },
        styleOverrides: {
          root: ({ theme: t }) => ({
            borderRadius: radii.lg,
            boxShadow: shadows.card,
            // Cards that are links lift a little under a mouse.
            '@media (hover: hover)': {
              transition: t.transitions.create(['border-color', 'box-shadow'], { duration: t.transitions.duration.shorter }),
              '&:has(> a:hover)': {
                borderColor: t.palette.primary.main,
                boxShadow: shadows.cardHover,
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
            lineHeight: lineHeight.tight,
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
  return responsiveFontSizes(baseTheme)
}

/** Every theme the user can choose, by name. */
export const themes = Object.fromEntries(
  Object.entries(palettes).map(([name, palette]) => [name, createAppTheme(palette)]),
) as Record<ThemeName, Theme>

/** The default theme. */
export const theme = themes[DEFAULT_THEME]


/** Colours the phone's browser bar like the site header. */
export function setBrowserThemeColor(theme: Theme) {
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme.palette.header.main)
}
