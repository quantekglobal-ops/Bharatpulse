import { useTheme } from '@mui/material/styles'
import { LineChart } from '@mui/x-charts/LineChart'
import type { Product, RatePoint } from '@/interfaces/rates'
import { formatShortDate } from '@/utils/date'
import { formatIndianNumber, formatPrice } from '@/utils/format'

interface PriceChartProps {
  label: string
  product: Product
  points: RatePoint[]
}

const MAX_MARKED_POINTS = 10

export function PriceChart({ label, product, points }: PriceChartProps) {
  const theme = useTheme()
  const prices = points.map(({ price }) => price)
  const low = Math.min(...prices)
  const high = Math.max(...prices)
  const padding = (high - low || high * 0.01) * 0.2

  return (
    <LineChart
      aria-label={label}
      height={280}
      hideLegend
      colors={[theme.palette.success.main]}
      grid={{ horizontal: true, vertical: points.length <= MAX_MARKED_POINTS }}
      margin={{ left: 4, right: 24, top: 16, bottom: 4 }}
      xAxis={[
        {
          scaleType: 'point',
          data: points.map(({ date }) => date),
          valueFormatter: (date: string) => formatShortDate(date),
        },
      ]}
      yAxis={[
        {
          min: low - padding,
          max: high + padding,
          width: 72,
          tickNumber: 5,
          valueFormatter: (value: number) => formatIndianNumber(value),
        },
      ]}
      series={[
        {
          data: prices,
          label: product.name,
          area: true,
          baseline: 'min',
          curve: 'linear',
          showMark: points.length <= MAX_MARKED_POINTS,
          valueFormatter: (value) =>
            value === null ? '' : formatPrice(value, product.unit),
        },
      ]}
      sx={{ '& .MuiLineChart-area': { opacity: 0.15 } }}
    />
  )
}
