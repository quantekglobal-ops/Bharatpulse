import AccountTreeOutlinedIcon from '@mui/icons-material/AccountTreeOutlined'
import CampaignOutlinedIcon from '@mui/icons-material/CampaignOutlined'
import CategoryOutlinedIcon from '@mui/icons-material/CategoryOutlined'
import DashboardOutlinedIcon from '@mui/icons-material/DashboardOutlined'
import LocationCityOutlinedIcon from '@mui/icons-material/LocationCityOutlined'
import LogoutIcon from '@mui/icons-material/Logout'
import ManageSearchOutlinedIcon from '@mui/icons-material/ManageSearchOutlined'
import MapOutlinedIcon from '@mui/icons-material/MapOutlined'
import MenuIcon from '@mui/icons-material/Menu'
import NewspaperOutlinedIcon from '@mui/icons-material/NewspaperOutlined'
import PeopleOutlinedIcon from '@mui/icons-material/PeopleOutlined'
import SellOutlinedIcon from '@mui/icons-material/SellOutlined'
import type { SvgIconComponent } from '@mui/icons-material'
import AppBar from '@mui/material/AppBar'
import Avatar from '@mui/material/Avatar'
import Box from '@mui/material/Box'
import Divider from '@mui/material/Divider'
import Drawer from '@mui/material/Drawer'
import List from '@mui/material/List'
import ListItemButton from '@mui/material/ListItemButton'
import ListItemIcon from '@mui/material/ListItemIcon'
import ListItemText from '@mui/material/ListItemText'
import Menu from '@mui/material/Menu'
import MenuItem from '@mui/material/MenuItem'
import Stack from '@mui/material/Stack'
import Toolbar from '@mui/material/Toolbar'
import { useState } from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { AppIconButton } from '@/components/common/AppIconButton'
import { AppTypography } from '@/components/common/AppTypography'
import { APP_NAME, LOGO_MARK_SRC } from '@/constants/app'
import { routes } from '@/constants/routes'
import { useAuth } from '@/hooks/useAuth'
import { adminLayoutStyles as styles } from '@/theme/styles'

interface NavItem {
  label: string
  to: string
  Icon: SvgIconComponent
}

/** The side menu. Add a screen here and in AppRoutes. */
const navItems: NavItem[] = [
  { label: 'Dashboard', to: routes.dashboard, Icon: DashboardOutlinedIcon },
  { label: 'Manage Users', to: routes.users, Icon: PeopleOutlinedIcon },
  { label: 'Category List', to: routes.categories, Icon: CategoryOutlinedIcon },
  { label: 'Sub Category List', to: routes.subCategories, Icon: AccountTreeOutlinedIcon },
  { label: 'Price List', to: routes.prices, Icon: SellOutlinedIcon },
  { label: 'News List', to: routes.news, Icon: NewspaperOutlinedIcon },
  { label: 'Ads List', to: routes.ads, Icon: CampaignOutlinedIcon },
  { label: 'SEO Meta Data', to: routes.seo, Icon: ManageSearchOutlinedIcon },
  { label: 'Manage States', to: routes.states, Icon: MapOutlinedIcon },
  { label: 'Manage Cities', to: routes.cities, Icon: LocationCityOutlinedIcon },
]

function SideNav({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <Box component="nav" aria-label="Main">
      <Toolbar />
      <List sx={styles.navList}>
        {navItems.map(({ label, to, Icon }) => (
          <li key={to}>
            <ListItemButton component={NavLink} to={to} end onClick={onNavigate} sx={styles.navItem}>
              <ListItemIcon sx={styles.navIcon}>
                <Icon />
              </ListItemIcon>
              <ListItemText primary={label} />
            </ListItemButton>
          </li>
        ))}
      </List>
    </Box>
  )
}

/** Top bar, side menu and the current screen, for signed-in admins. */
export function AdminLayout() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [navOpen, setNavOpen] = useState(false)
  const [menuAnchor, setMenuAnchor] = useState<HTMLElement | null>(null)

  const signOut = async () => {
    setMenuAnchor(null)
    await logout()
    navigate(routes.login, { replace: true })
  }

  return (
    <Box sx={styles.root}>
      <AppBar position="fixed" elevation={0} sx={styles.appBar}>
        <Toolbar>
          <AppIconButton label="Open menu" edge="start" onClick={() => setNavOpen(true)} sx={styles.menuButton}>
            <MenuIcon />
          </AppIconButton>
          <Box component="img" src={LOGO_MARK_SRC} alt="" sx={styles.brandIcon} />
          <AppTypography variant="h6" component="p" noWrap sx={styles.brand}>
            {APP_NAME}
          </AppTypography>
          <AppIconButton
            label="Account"
            aria-haspopup="menu"
            aria-expanded={menuAnchor ? 'true' : undefined}
            onClick={(event) => setMenuAnchor(event.currentTarget)}
          >
            <Avatar sx={styles.avatar}>{user?.name.charAt(0).toUpperCase() ?? 'A'}</Avatar>
          </AppIconButton>
          <Menu
            anchorEl={menuAnchor}
            open={menuAnchor !== null}
            onClose={() => setMenuAnchor(null)}
            anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
            transformOrigin={{ vertical: 'top', horizontal: 'right' }}
          >
            <Box sx={styles.account}>
              <AppTypography variant="subtitle2">{user?.name}</AppTypography>
              <AppTypography variant="caption" color="text.secondary">
                {user?.email}
              </AppTypography>
            </Box>
            <Divider />
            <MenuItem onClick={signOut}>
              <ListItemIcon>
                <LogoutIcon fontSize="small" />
              </ListItemIcon>
              Sign out
            </MenuItem>
          </Menu>
        </Toolbar>
      </AppBar>

      {/* Phones and tablets: a drawer that slides in. Desktops: always open. */}
      <Drawer
        variant="temporary"
        open={navOpen}
        onClose={() => setNavOpen(false)}
        ModalProps={{ keepMounted: true }}
        sx={[styles.drawer, styles.drawerTemporary]}
      >
        <SideNav onNavigate={() => setNavOpen(false)} />
      </Drawer>
      <Drawer variant="permanent" open sx={[styles.drawer, styles.drawerPermanent]}>
        <SideNav />
      </Drawer>

      <Box component="main" sx={styles.main}>
        <Toolbar />
        <Stack spacing={3}>
          <Outlet />
        </Stack>
      </Box>
    </Box>
  )
}
