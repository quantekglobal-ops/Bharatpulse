import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Provider } from 'react-redux'
import { BrowserRouter } from 'react-router-dom'
import { AppThemeProvider } from '@/components/layout/AppThemeProvider'
import { PageTranslation } from '@/components/layout/PageTranslation'
import { TextScaleStyles } from '@/components/layout/TextScaleStyles'
import { AppRoutes } from '@/routes/AppRoutes'
import { store } from '@/store'

const queryClient = new QueryClient({
  defaultOptions: { queries: { staleTime: 5 * 60_000, retry: 1 } },
})

export default function App() {
  return (
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <AppThemeProvider>
          <TextScaleStyles />
          <PageTranslation />
          <BrowserRouter basename={import.meta.env.BASE_URL} future={{ v7_startTransition: false, v7_relativeSplatPath: true }}>
            <AppRoutes />
          </BrowserRouter>
        </AppThemeProvider>
      </QueryClientProvider>
    </Provider>
  )
}
