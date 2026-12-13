import Box from '@mui/material/Box'
import { Suspense } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { AppLoader } from '@/components/common/AppLoader'
import { ErrorBoundary } from '@/components/common/ErrorBoundary'
import { BottomNav } from '@/components/layout/BottomNav'
import { NotificationHost } from '@/components/layout/NotificationHost'
import { ScrollToTop } from '@/components/layout/ScrollToTop'
import { SiteFooter } from '@/components/layout/SiteFooter'
import { SiteHeader } from '@/components/layout/SiteHeader'

/** Frame shared by every screen. */
export function MainLayout() {
  const { pathname } = useLocation()

  return (
    <Box sx={{ minHeight: '100dvh', display: 'flex', flexDirection: 'column' }}>
      <ScrollToTop />
      <SiteHeader />
      {/* Bottom space keeps content clear of the phone navigation. */}
      <Box component="main" sx={{ flexGrow: 1, pb: { xs: 'calc(72px + env(safe-area-inset-bottom))', md: 0 } }}>
        <ErrorBoundary key={pathname}>
          <Suspense fallback={<AppLoader />}>
            <Outlet />
          </Suspense>
        </ErrorBoundary>
      </Box>
      <SiteFooter />
      <BottomNav />
      <NotificationHost />
    </Box>
  )
}
