import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown'
import ArrowDropUpIcon from '@mui/icons-material/ArrowDropUp'
import RemoveIcon from '@mui/icons-material/Remove'
import { AppChip } from '@/components/common/AppChip'
import { formatIndianNumber, getTrend } from '@/utils/format'

const looks = {
  up: { Icon: ArrowDropUpIcon, sign: '+', color: 'success' },
  down: { Icon: ArrowDropDownIcon, sign: '−', color: 'error' },
  flat: { Icon: RemoveIcon, sign: '', color: 'text' },
} as const

/** Price movement since the day before: arrow, sign and colour. */
export function PriceChange({ change }: { change: number }) {
  const { Icon, sign, color } = looks[getTrend(String(change))]
  const text = `${sign}${formatIndianNumber(Math.abs(change))}`

  return (
    <AppChip
      icon={<Icon aria-hidden />}
      label={text}
      title="vs yesterday"
      sx={{
        fontVariantNumeric: 'tabular-nums',
        color: color === 'text' ? 'text.secondary' : `${color}.main`,
        bgcolor: color === 'text' ? 'action.hover' : `${color}.light`,
        '& .MuiChip-icon': { color: 'inherit' },
      }}
    />
  )
}
