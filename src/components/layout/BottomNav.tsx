import BottomNavigation from '@mui/material/BottomNavigation'
import BottomNavigationAction from '@mui/material/BottomNavigationAction'
import Paper from '@mui/material/Paper'
import { Link, useLocation } from 'react-router-dom'
import { activeNavItem, navItems } from './navItems'

/** Main navigation on phones; wider screens use the header. */
export function BottomNav() {
  const { pathname } = useLocation()
  const active = activeNavItem(pathname)

  return (
    <Paper
      component="nav"
      aria-label="Main menu"
      square
      elevation={8}
      sx={{
        display: { md: 'none' },
        position: 'fixed',
        insetInline: 0,
        bottom: 0,
        zIndex: 'appBar',
        pb: 'env(safe-area-inset-bottom)',
      }}
    >
      <BottomNavigation showLabels value={active?.to ?? false} sx={{ height: 'auto', minHeight: 56 }}>
        {navItems.map(({ to, label, Icon }) => (
          <BottomNavigationAction
            key={to}
            component={Link}
            to={to}
            value={to}
            label={label}
            icon={<Icon fontSize="small" />}
            aria-current={active?.to === to ? 'page' : undefined}
            sx={{
              // All items must fit on a 320px screen.
              flex: '1 1 auto',
              minWidth: 0,
              px: 0.25,
              py: 0.75,
              gap: 0.25,
              // Keeps the icons in line when a label wraps.
              justifyContent: 'flex-start',
            }}
          />
        ))}
      </BottomNavigation>
    </Paper>
  )
}
