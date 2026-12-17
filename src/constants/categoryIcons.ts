import type { SvgIconComponent } from '@mui/icons-material'
import AccountBalanceIcon from '@mui/icons-material/AccountBalance'
import AgricultureIcon from '@mui/icons-material/Agriculture'
import BoltIcon from '@mui/icons-material/Bolt'
import CalculateIcon from '@mui/icons-material/Calculate'
import CategoryIcon from '@mui/icons-material/Category'
import CelebrationIcon from '@mui/icons-material/Celebration'
import CheckroomIcon from '@mui/icons-material/Checkroom'
import CommuteIcon from '@mui/icons-material/Commute'
import ConstructionIcon from '@mui/icons-material/Construction'
import DevicesIcon from '@mui/icons-material/Devices'
import DirectionsBusIcon from '@mui/icons-material/DirectionsBus'
import DirectionsCarIcon from '@mui/icons-material/DirectionsCar'
import FlightIcon from '@mui/icons-material/Flight'
import GrassIcon from '@mui/icons-material/Grass'
import HomeWorkIcon from '@mui/icons-material/HomeWork'
import KebabDiningIcon from '@mui/icons-material/KebabDining'
import LeaderboardIcon from '@mui/icons-material/Leaderboard'
import LocalGasStationIcon from '@mui/icons-material/LocalGasStation'
import LocalPharmacyIcon from '@mui/icons-material/LocalPharmacy'
import LocationCityIcon from '@mui/icons-material/LocationCity'
import MovieIcon from '@mui/icons-material/Movie'
import NewspaperIcon from '@mui/icons-material/Newspaper'
import PercentIcon from '@mui/icons-material/Percent'
import PropaneTankIcon from '@mui/icons-material/PropaneTank'
import RestaurantIcon from '@mui/icons-material/Restaurant'
import SchoolIcon from '@mui/icons-material/School'
import ShoppingBasketIcon from '@mui/icons-material/ShoppingBasket'
import SportsCricketIcon from '@mui/icons-material/SportsCricket'
import AssuredWorkloadIcon from '@mui/icons-material/AssuredWorkload'
import TrendingUpIcon from '@mui/icons-material/TrendingUp'
import TwoWheelerIcon from '@mui/icons-material/TwoWheeler'
import VolunteerActivismIcon from '@mui/icons-material/VolunteerActivism'
import WaterDropIcon from '@mui/icons-material/WaterDrop'
import WbCloudyIcon from '@mui/icons-material/WbCloudy'
import WbSunnyIcon from '@mui/icons-material/WbSunny'
import WorkspacePremiumIcon from '@mui/icons-material/WorkspacePremium'
import { DrumstickIcon } from '@/components/icons/DrumstickIcon'
import { tones } from '@/theme/tones'
import type { ToneName } from '@/theme/tones'

/**
 * Icons the main app can show, by the code saved on a category. The same list as the main app's
 * `src/constants/categoryIcons.ts`: add an icon to both to offer it.
 */
export const categoryIcons: Record<string, SvgIconComponent> = {
  AccountBalance: AccountBalanceIcon,
  Agriculture: AgricultureIcon,
  AssuredWorkload: AssuredWorkloadIcon,
  Bolt: BoltIcon,
  Calculate: CalculateIcon,
  Celebration: CelebrationIcon,
  Checkroom: CheckroomIcon,
  Commute: CommuteIcon,
  Construction: ConstructionIcon,
  Devices: DevicesIcon,
  DirectionsBus: DirectionsBusIcon,
  DirectionsCar: DirectionsCarIcon,
  Drumstick: DrumstickIcon,
  Flight: FlightIcon,
  Grass: GrassIcon,
  HomeWork: HomeWorkIcon,
  KebabDining: KebabDiningIcon,
  Leaderboard: LeaderboardIcon,
  LocalGasStation: LocalGasStationIcon,
  LocalPharmacy: LocalPharmacyIcon,
  LocationCity: LocationCityIcon,
  Movie: MovieIcon,
  Newspaper: NewspaperIcon,
  Percent: PercentIcon,
  PropaneTank: PropaneTankIcon,
  Restaurant: RestaurantIcon,
  School: SchoolIcon,
  ShoppingBasket: ShoppingBasketIcon,
  SportsCricket: SportsCricketIcon,
  TrendingUp: TrendingUpIcon,
  TwoWheeler: TwoWheelerIcon,
  VolunteerActivism: VolunteerActivismIcon,
  WaterDrop: WaterDropIcon,
  WbCloudy: WbCloudyIcon,
  WbSunny: WbSunnyIcon,
  WorkspacePremium: WorkspacePremiumIcon,
}

/** The icon codes, A to Z, for the suggestions. */
export const CATEGORY_ICON_CODES = Object.keys(categoryIcons).sort()

export const DEFAULT_CATEGORY_ICON = 'Category'
export const DEFAULT_CATEGORY_COLOR: ToneName = 'blue'

export const isKnownIcon = (code: string) => Object.hasOwn(categoryIcons, code)
export const isTone = (name: string): name is ToneName => Object.hasOwn(tones, name)

/** The colour choices, named as the main app names them. */
export const CATEGORY_COLORS = Object.keys(tones) as ToneName[]

/** Icon and colour saved on a category, with the main app's fallbacks for unknown names. */
export const categoryLook = ({ icon, color }: { icon: string; color: string }) => ({
  Icon: isKnownIcon(icon) ? categoryIcons[icon] : CategoryIcon,
  tone: tones[isTone(color) ? color : DEFAULT_CATEGORY_COLOR],
})
