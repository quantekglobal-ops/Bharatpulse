import CategoryIcon from '@mui/icons-material/Category'
import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Stack from '@mui/material/Stack'
import { Suspense, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { AppCard } from '@/components/common/AppCard'
import { AppDrawer } from '@/components/common/AppDrawer'
import { AppIconButton } from '@/components/common/AppIconButton'
import { AppLoader } from '@/components/common/AppLoader'
import { activeNavItem } from '@/components/layout/navItems'
import { PageHeader } from '@/components/layout/PageHeader'
import { Ticker } from '@/components/layout/Ticker'
import { routes } from '@/constants/routes'
import { CategoryNav } from '@/features/user/components/CategoryNav'
import { Toolbar } from '@/features/user/components/Toolbar'
import { feedLayoutStyles as styles } from '@/theme/styles'

/** Adds search, the news ticker and category links around the detailed feeds. */
export default function FeedLayout() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { pathname } = useLocation()
  const section = activeNavItem(pathname)
  // Pages opened from the menu have no Back button; a single category does.
  const isMenuPage = pathname === section?.to
  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <PageHeader
        title={section?.label ?? 'Search All'}
        Decoration={section?.Icon}
        backTo={isMenuPage ? undefined : routes.search}
        // The search bar below has it.
        scrollControl={false}
        actions={
          <Box sx={styles.categoriesButton}>
            <AppIconButton label="Categories" edge="end" onClick={() => setMenuOpen(true)}>
              <CategoryIcon />
            </AppIconButton>
          </Box>
        }
      />
      <Ticker />
      <Toolbar />
      <Container>
        <Stack direction="row" sx={styles.columns}>
          <Box component="aside" sx={styles.sidebar}>
            <AppCard component="div" sx={styles.sidebarCard}>
              <CategoryNav />
            </AppCard>
          </Box>
          <Box sx={styles.content}>
            <Suspense fallback={<AppLoader />}>
              <Outlet />
            </Suspense>
          </Box>
        </Stack>
      </Container>
      <AppDrawer open={menuOpen} title="Categories" onClose={closeMenu}>
        <CategoryNav onNavigate={closeMenu} />
      </AppDrawer>
    </>
  )
}
