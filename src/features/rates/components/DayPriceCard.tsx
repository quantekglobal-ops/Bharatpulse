import { AppCard } from '@/components/common/AppCard'
import { AppTypography } from '@/components/common/AppTypography'

interface DayPriceCardProps {
  label: string
  price: string
  color: 'success' | 'primary'
}

export function DayPriceCard({ label, price, color }: DayPriceCardProps) {
  return (
    <AppCard component="div" sx={{ p: 2, textAlign: 'center', bgcolor: `${color}.light`, height: '100%' }}>
      <AppTypography variant="subtitle2" color={`${color}.main`}>
        {label}
      </AppTypography>
      <AppTypography variant="h5" component="p" color={`${color}.main`}>
        {price}
      </AppTypography>
    </AppCard>
  )
}
