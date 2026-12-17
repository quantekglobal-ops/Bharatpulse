import BottomNavigation from '@mui/material/BottomNavigation'
import BottomNavigationAction from '@mui/material/BottomNavigationAction'
import Paper from '@mui/material/Paper'
import { Link, useLocation } from 'react-router-dom'
import { bottomNavStyles as styles } from '@/theme/styles'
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
      sx={styles.root}
    >
      <BottomNavigation showLabels value={active?.to ?? false} sx={styles.bar}>
        {navItems.map(({ to, label, Icon }) => (
          <BottomNavigationAction
            key={to}
            component={Link}
            to={to}
            value={to}
            label={label}
            icon={<Icon fontSize="small" />}
            aria-current={active?.to === to ? 'page' : undefined}
            sx={styles.item}
          />
        ))}
      </BottomNavigation>
    </Paper>
  )
}
