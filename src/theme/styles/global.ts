import type { GlobalStylesProps } from '@mui/material/GlobalStyles'

type GlobalStyle = GlobalStylesProps['styles']

/** The user's text size. The theme's sizes are in rem, so they all follow the root size. */
export const textScaleStyles = (scale: number): GlobalStyle => ({ html: { fontSize: `${scale}%` } })

/** On a translated page: hides Google's bar, which would cover the header, and the space it keeps for it. */
export const translatedPageStyles: GlobalStyle = {
  'body > .skiptranslate': { display: 'none' },
  body: { top: '0 !important' },
}
