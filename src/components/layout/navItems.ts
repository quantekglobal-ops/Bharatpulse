import BarChartIcon from '@mui/icons-material/BarChart'
import HomeIcon from '@mui/icons-material/Home'
import LocationOnIcon from '@mui/icons-material/LocationOn'
import SearchIcon from '@mui/icons-material/Search'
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
  { to: routes.home, label: 'Home', Icon: HomeIcon, sections: ['', 'calculator'] },
  { to: routes.cities, label: 'Cities', Icon: LocationOnIcon, sections: ['cities', 'states'] },
  { to: routes.search, label: 'Search All', Icon: SearchIcon, sections: ['search'] },
  { to: routes.favourites, label: 'Favourites', Icon: StarIcon, sections: ['favourites'] },
  { to: routes.trends, label: 'Trends', Icon: BarChartIcon, sections: ['trends'] },
]

export const activeNavItem = (pathname: string) =>
  navItems.find(({ sections }) => sections.includes(pathname.split('/')[1]))
