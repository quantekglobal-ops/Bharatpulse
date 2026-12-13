import Stack from '@mui/material/Stack'
import { useLocation } from 'react-router-dom'
import { AppButton } from '@/components/common/AppButton'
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
      // Scrolls in the rare case that large text leaves too little room.
      sx={{ columnGap: { md: 0, xl: 0.5 }, overflowX: 'auto' }}
    >
      {navItems.map(({ to, label, Icon }) => (
        <AppButton
          key={to}
          to={to}
          variant="text"
          color="inherit"
          startIcon={<Icon />}
          aria-current={active?.to === to ? 'page' : undefined}
          sx={{
            px: { md: 1, xl: 1.5 },
            // Long names in other languages take two lines.
            whiteSpace: 'normal',
            lineHeight: 1.2,
            '& .MuiButton-startIcon': { display: { md: 'none', xl: 'inherit' } },
            '&[aria-current]': { bgcolor: 'rgba(255, 255, 255, 0.18)' },
          }}
        >
          {label}
        </AppButton>
      ))}
    </Stack>
  )
}
