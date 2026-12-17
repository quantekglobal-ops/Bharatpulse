import CssBaseline from '@mui/material/CssBaseline'
import { ThemeProvider } from '@mui/material/styles'
import { StrictMode } from 'react'
import type { ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import { StartupScreen } from '@/components/layout/StartupScreen'
import { loadAppData } from '@/services/appDataService'
import { readStoredThemeName } from '@/theme/palettes'
import { setBrowserThemeColor, themes } from '@/theme/theme'
import { hideBootSplash } from '@/utils/bootSplash'

/** The loading screen already has the user's theme. */
const theme = themes[readStoredThemeName()]
setBrowserThemeColor(theme)

const root = createRoot(document.getElementById('root')!)
const render = (content: ReactNode) => root.render(<StrictMode>{content}</StrictMode>)
const renderStartup = (failed = false) =>
  render(
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <StartupScreen failed={failed} />
    </ThemeProvider>,
  )

/** If the first page never gets ready (e.g. its code fails to load), the boot screen still goes after this. */
const BOOT_SPLASH_TIMEOUT_MS = 10_000

// Under the logo boot screen of index.html, which covers it until the first page is ready.
renderStartup()
try {
  await loadAppData()
  // Imported afterwards because its modules read the app data as they load.
  const { setStartLocation } = await import('@/utils/startLocation')
  // Before the store reads localStorage, so the first home page opens on the visitor's city.
  await setStartLocation().catch((error: unknown) => console.error(error))
  const { default: App } = await import('./App')
  render(<App />)
  window.setTimeout(() => hideBootSplash(), BOOT_SPLASH_TIMEOUT_MS)
} catch (error) {
  console.error(error)
  renderStartup(true)
  hideBootSplash({ immediately: true })
}
