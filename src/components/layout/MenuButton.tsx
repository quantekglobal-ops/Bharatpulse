import MenuIcon from '@mui/icons-material/Menu'
import List from '@mui/material/List'
import ListItem from '@mui/material/ListItem'
import ListItemButton from '@mui/material/ListItemButton'
import ListItemIcon from '@mui/material/ListItemIcon'
import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AppDrawer } from '@/components/common/AppDrawer'
import { AppIconButton } from '@/components/common/AppIconButton'
import { AppTypography } from '@/components/common/AppTypography'
import { activeNavItem, navItems } from './navItems'

/** Opens the main menu where the header has no room for it. */
export function MenuButton() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const active = activeNavItem(pathname)
  const close = () => setOpen(false)

  return (
    <>
      <AppIconButton label="Menu" aria-haspopup="dialog" aria-expanded={open} onClick={() => setOpen(true)}>
        <MenuIcon />
      </AppIconButton>
      <AppDrawer open={open} title="Menu" onClose={close}>
        <List component="nav" aria-label="Main menu" disablePadding>
          {navItems.map(({ to, label, Icon }) => (
            <ListItem key={to} component="div" disablePadding>
              <ListItemButton
                component={Link}
                to={to}
                onClick={close}
                selected={active?.to === to}
                aria-current={active?.to === to ? 'page' : undefined}
                sx={{ minHeight: 48, borderRadius: 1 }}
              >
                <ListItemIcon sx={{ minWidth: 40 }}>
                  <Icon color={active?.to === to ? 'primary' : undefined} />
                </ListItemIcon>
                <AppTypography variant="subtitle1" component="span">
                  {label}
                </AppTypography>
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      </AppDrawer>
    </>
  )
}
