import CssBaseline from '@mui/material/CssBaseline'
import { ThemeProvider } from '@mui/material/styles'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Provider } from 'react-redux'
import { BrowserRouter } from 'react-router-dom'
import { PageTranslation } from '@/components/layout/PageTranslation'
import { TextScaleStyles } from '@/components/layout/TextScaleStyles'
import { AppRoutes } from '@/routes/AppRoutes'
import { store } from '@/store'
import { theme } from '@/theme/theme'

const queryClient = new QueryClient({
  defaultOptions: { queries: { staleTime: 5 * 60_000, retry: 1 } },
})

export default function App() {
  return (
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <ThemeProvider theme={theme}>
          <CssBaseline />
          <TextScaleStyles />
          <PageTranslation />
          <BrowserRouter basename={import.meta.env.BASE_URL} future={{ v7_startTransition: false, v7_relativeSplatPath: true }}>
            <AppRoutes />
          </BrowserRouter>
        </ThemeProvider>
      </QueryClientProvider>
    </Provider>
  )
}
