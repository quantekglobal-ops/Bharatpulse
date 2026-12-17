import MenuIcon from '@mui/icons-material/Menu'
import List from '@mui/material/List'
import ListItem from '@mui/material/ListItem'
import ListItemButton from '@mui/material/ListItemButton'
import ListItemIcon from '@mui/material/ListItemIcon'
import { useId, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AppDrawer } from '@/components/common/AppDrawer'
import { AppIconButton } from '@/components/common/AppIconButton'
import { AppTypography } from '@/components/common/AppTypography'
import { menuButtonStyles as styles } from '@/theme/styles'
import { activeNavItem, navItems, pageLinks } from './navItems'
import { ThemeList } from './ThemeMenu'

/** Opens the main menu where the header has no room for it. */
export function MenuButton() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const active = activeNavItem(pathname)
  const close = () => setOpen(false)
  const moreHeadingId = useId()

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
                sx={styles.item}
              >
                <ListItemIcon sx={styles.icon}>
                  <Icon color={active?.to === to ? 'primary' : undefined} />
                </ListItemIcon>
                <AppTypography variant="subtitle1" component="span">
                  {label}
                </AppTypography>
              </ListItemButton>
            </ListItem>
          ))}
        </List>
        <AppTypography id={moreHeadingId} variant="overline" component="h3" color="text.secondary" sx={styles.heading}>
          More
        </AppTypography>
        <List component="nav" aria-labelledby={moreHeadingId} disablePadding>
          {pageLinks.map(({ to, label, Icon }) => (
            <ListItem key={to} component="div" disablePadding>
              <ListItemButton
                component={Link}
                to={to}
                onClick={close}
                selected={pathname === to}
                aria-current={pathname === to ? 'page' : undefined}
                sx={styles.item}
              >
                <ListItemIcon sx={styles.icon}>
                  <Icon color={pathname === to ? 'primary' : undefined} />
                </ListItemIcon>
                <AppTypography variant="subtitle1" component="span">
                  {label}
                </AppTypography>
              </ListItemButton>
            </ListItem>
          ))}
        </List>
        <ThemeList />
      </AppDrawer>
    </>
  )
}
