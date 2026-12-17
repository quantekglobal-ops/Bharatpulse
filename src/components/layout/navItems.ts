import BarChartIcon from '@mui/icons-material/BarChart'
import GavelIcon from '@mui/icons-material/GavelOutlined'
import HomeIcon from '@mui/icons-material/Home'
import LocationOnIcon from '@mui/icons-material/LocationOn'
import MailIcon from '@mui/icons-material/MailOutlined'
import PrivacyTipIcon from '@mui/icons-material/PrivacyTipOutlined'
import SearchIcon from '@mui/icons-material/Search'
import SettingsIcon from '@mui/icons-material/SettingsOutlined'
import StarIcon from '@mui/icons-material/Star'
import type { SvgIconComponent } from '@mui/icons-material'
import { routes } from '@/constants/routes'

interface NavItem {
  to: string
  label: string
  Icon: SvgIconComponent
  /** First path segments that belong to this item. */
  sections: string[]
}

export const navItems: NavItem[] = [
  { to: routes.home, label: 'Home', Icon: HomeIcon, sections: ['', 'emi-calculator', 'gst-calculator'] },
  { to: routes.cities, label: 'Cities', Icon: LocationOnIcon, sections: ['cities', 'states'] },
  { to: routes.search, label: 'Search All', Icon: SearchIcon, sections: ['search'] },
  { to: routes.favourites, label: 'Favourites', Icon: StarIcon, sections: ['favourites'] },
  { to: routes.trends, label: 'Trends', Icon: BarChartIcon, sections: ['trends'] },
]

/** The app's own pages that are not in the main menu: in the footer and the menu drawer. */
export const pageLinks: Pick<NavItem, 'to' | 'label' | 'Icon'>[] = [
  { to: routes.settings, label: 'Settings', Icon: SettingsIcon },
  { to: routes.disclaimer, label: 'Disclaimer', Icon: GavelIcon },
  { to: routes.privacyPolicy, label: 'Privacy Policy', Icon: PrivacyTipIcon },
  { to: routes.contact, label: 'Contact us', Icon: MailIcon },
]

export const activeNavItem = (pathname: string) =>
  navItems.find(({ sections }) => sections.includes(pathname.split('/')[1]))
