import CssBaseline from '@mui/material/CssBaseline'
import { ThemeProvider } from '@mui/material/styles'
import { StrictMode } from 'react'
import type { ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import { StartupScreen } from '@/components/layout/StartupScreen'
import { loadAppData } from '@/services/appDataService'
import { theme } from '@/theme/theme'

const root = createRoot(document.getElementById('root')!)
const render = (content: ReactNode) => root.render(<StrictMode>{content}</StrictMode>)
const renderStartup = (failed = false) =>
  render(
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <StartupScreen failed={failed} />
    </ThemeProvider>,
  )

renderStartup()
try {
  await loadAppData()
  // Imported afterwards because its modules read the app data as they load.
  const { default: App } = await import('./App')
  render(<App />)
} catch (error) {
  console.error(error)
  renderStartup(true)
}
