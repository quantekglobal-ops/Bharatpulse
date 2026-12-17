import CampaignOutlinedIcon from '@mui/icons-material/CampaignOutlined'
import CategoryOutlinedIcon from '@mui/icons-material/CategoryOutlined'
import GroupsOutlinedIcon from '@mui/icons-material/GroupsOutlined'
import SellOutlinedIcon from '@mui/icons-material/SellOutlined'
import TrendingDownIcon from '@mui/icons-material/TrendingDown'
import TrendingUpIcon from '@mui/icons-material/TrendingUp'
import type { SvgIconComponent } from '@mui/icons-material'
import Box from '@mui/material/Box'
import CardContent from '@mui/material/CardContent'
import Stack from '@mui/material/Stack'
import { AppCard } from '@/components/common/AppCard'
import { AppTypography } from '@/components/common/AppTypography'
import type { DashboardStat, StatKey } from '@/interfaces/dashboard'
import { statCardStyles as styles } from '@/theme/styles'

const icons: Record<StatKey, SvgIconComponent> = {
  categories: CategoryOutlinedIcon,
  priceItems: SellOutlinedIcon,
  imageAds: CampaignOutlinedIcon,
  visitors: GroupsOutlinedIcon,
}

const numberFormat = new Intl.NumberFormat('en-IN')

/** One figure of the dashboard, with its change since yesterday. */
export function StatCard({ stat }: { stat: DashboardStat }) {
  const Icon = icons[stat.key]
  const { changePercent } = stat
  const rising = changePercent !== undefined && changePercent >= 0
  const ChangeIcon = rising ? TrendingUpIcon : TrendingDownIcon
  return (
    <AppCard sx={styles.root}>
      <CardContent>
        <Stack direction="row" spacing={2} sx={styles.row}>
          <Box sx={styles.icon} aria-hidden>
            <Icon />
          </Box>
          <Box sx={styles.text}>
            <AppTypography variant="body2" color="text.secondary" component="h2">
              {stat.label}
            </AppTypography>
            <AppTypography variant="h4" component="p" sx={styles.value}>
              {numberFormat.format(stat.value)}
            </AppTypography>
          </Box>
        </Stack>
        {changePercent !== undefined && (
          <Stack direction="row" spacing={0.5} sx={styles.change}>
            <ChangeIcon fontSize="small" color={rising ? 'success' : 'error'} aria-hidden />
            {/* The words say up or down too, so the colour is not the only sign. */}
            <AppTypography variant="caption" color={rising ? 'success.main' : 'error.main'}>
              {`${rising ? 'Up' : 'Down'} ${Math.abs(changePercent)}% since yesterday`}
            </AppTypography>
          </Stack>
        )}
      </CardContent>
    </AppCard>
  )
}
