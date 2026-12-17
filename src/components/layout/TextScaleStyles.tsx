import GlobalStyles from '@mui/material/GlobalStyles'
import { useAppSelector } from '@/hooks/useStore'
import { textScaleStyles } from '@/theme/styles'

/** Applies the chosen text size. The theme's sizes are in rem, so they all follow the root size. */
export function TextScaleStyles() {
  const scale = useAppSelector(({ preferences }) => preferences.textScale)
  return <GlobalStyles styles={textScaleStyles(scale)} />
}
