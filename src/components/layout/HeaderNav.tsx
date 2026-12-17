import Stack from '@mui/material/Stack'
import { useLocation } from 'react-router-dom'
import { AppButton } from '@/components/common/AppButton'
import { headerNavStyles as styles } from '@/theme/styles'
import { activeNavItem, navItems } from './navItems'

/** Main navigation in the site bar; smaller screens use MenuButton and phones also BottomNav. */
export function HeaderNav() {
  const { pathname } = useLocation()
  const active = activeNavItem(pathname)

  return (
    <Stack
      component="nav"
      aria-label="Main menu"
      direction="row"
      sx={styles.root}
    >
      {navItems.map(({ to, label, Icon }) => (
        <AppButton
          key={to}
          to={to}
          variant="text"
          color="inherit"
          startIcon={<Icon />}
          aria-current={active?.to === to ? 'page' : undefined}
          sx={styles.link}
        >
          {label}
        </AppButton>
      ))}
    </Stack>
  )
}
