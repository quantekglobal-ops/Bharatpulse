import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import { AppAvatar } from '@/components/common/AppAvatar'
import { AppCard } from '@/components/common/AppCard'
import { AppTypography } from '@/components/common/AppTypography'
import type { City, Product, RateCategory, RateQuote, State } from '@/interfaces/rates'
import { formatPrice } from '@/utils/format'
import { PriceChange } from './PriceChange'

interface RateSummaryCardProps {
  category: RateCategory
  product: Product
  state: State
  /** Leave out for the state average. */
  city?: City
  quote: RateQuote
}

/** Large price at the top of a rate screen. */
export function RateSummaryCard({ category, product, state, city, quote }: RateSummaryCardProps) {
  return (
    <AppCard sx={{ p: 2, bgcolor: 'primary.light' }}>
      <Stack direction="row" spacing={2} sx={{ alignItems: 'center' }}>
        <AppAvatar
          Icon={category.Icon}
          tone={category.tone}
          look="solid"
          size={56}
        />
        <Box sx={{ flex: 1, minWidth: 0 }}>
          <AppTypography variant="subtitle1" component="h2">
            {city
              ? `${city.name} · ${product.name}`
              : `${state.name} average`}
          </AppTypography>
          <AppTypography variant="h5" component="p" color="primary.main">
            {formatPrice(quote.price, product.unit)}
          </AppTypography>
        </Box>
        <Stack spacing={0.5} sx={{ alignItems: 'center' }}>
          <PriceChange change={quote.change} />
          <AppTypography variant="caption" color="text.secondary">
            vs yesterday
          </AppTypography>
        </Stack>
      </Stack>
    </AppCard>
  )
}
