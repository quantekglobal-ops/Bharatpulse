import Box from '@mui/material/Box'
import { Suspense } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { AppLoader } from '@/components/common/AppLoader'
import { ErrorBoundary } from '@/components/common/ErrorBoundary'
import { BootSplashRelease } from '@/components/layout/BootSplashRelease'
import { BottomNav } from '@/components/layout/BottomNav'
import { NotificationHost } from '@/components/layout/NotificationHost'
import { ScrollToTop } from '@/components/layout/ScrollToTop'
import { SiteFooter } from '@/components/layout/SiteFooter'
import { SiteHeader } from '@/components/layout/SiteHeader'
import { mainLayoutStyles as styles } from '@/theme/styles'

/** Frame shared by every screen. */
export function MainLayout() {
  const { pathname } = useLocation()

  return (
    <Box sx={styles.root}>
      <ScrollToTop />
      <SiteHeader />
      {/* Bottom space keeps content clear of the phone navigation. */}
      <Box component="main" sx={styles.main}>
        <ErrorBoundary key={pathname}>
          <Suspense fallback={<AppLoader />}>
            <Outlet />
            {/* The logo boot screen stays until the first page is ready. */}
            <BootSplashRelease />
          </Suspense>
        </ErrorBoundary>
      </Box>
      <SiteFooter />
      <BottomNav />
      <NotificationHost />
    </Box>
  )
}
