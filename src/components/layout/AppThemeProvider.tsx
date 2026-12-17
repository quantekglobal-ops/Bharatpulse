import CssBaseline from '@mui/material/CssBaseline'
import { ThemeProvider } from '@mui/material/styles'
import { useEffect } from 'react'
import type { ReactNode } from 'react'
import { useAppSelector } from '@/hooks/useStore'
import { setBrowserThemeColor, themes } from '@/theme/theme'

/** Applies the colour theme the user chose. */
export function AppThemeProvider({ children }: { children: ReactNode }) {
  const themeName = useAppSelector(({ preferences }) => preferences.themeName)
  const theme = themes[themeName]

  useEffect(() => setBrowserThemeColor(theme), [theme])

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  )
}
