import { useTheme } from '@mui/material/styles'
import { LineChart } from '@mui/x-charts/LineChart'
import type { Product, RatePoint } from '@/interfaces/rates'
import { priceChartStyles as styles } from '@/theme/styles'
import { sizes } from '@/theme/tokens'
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
      height={sizes.chart.height}
      hideLegend
      colors={[theme.palette.success.main]}
      grid={{ horizontal: true, vertical: points.length <= MAX_MARKED_POINTS }}
      margin={sizes.chart.margin}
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
          width: sizes.chart.axisWidth,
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
      sx={styles.root}
    />
  )
}
