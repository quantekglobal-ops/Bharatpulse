import { AppCard } from '@/components/common/AppCard'
import { AppTypography } from '@/components/common/AppTypography'
import { dayPriceCardStyles as styles } from '@/theme/styles'

interface DayPriceCardProps {
  label: string
  price: string
  color: 'success' | 'primary'
}

export function DayPriceCard({ label, price, color }: DayPriceCardProps) {
  return (
    <AppCard component="div" sx={styles.root(color)}>
      <AppTypography variant="subtitle2" color={`${color}.main`}>
        {label}
      </AppTypography>
      <AppTypography variant="h5" component="p" color={`${color}.main`}>
        {price}
      </AppTypography>
    </AppCard>
  )
}
