import ChevronRightIcon from '@mui/icons-material/ChevronRight'
import Box from '@mui/material/Box'
import CardActionArea from '@mui/material/CardActionArea'
import Stack from '@mui/material/Stack'
import { Link } from 'react-router-dom'
import { AppAvatar } from '@/components/common/AppAvatar'
import { AppCard } from '@/components/common/AppCard'
import { AppTypography } from '@/components/common/AppTypography'
import { productsIn } from '@/constants/products'
import { categoryDetailPath } from '@/constants/routes'
import type { City, RateCategory, RateQuote, State } from '@/interfaces/rates'
import { categorySummaryCardStyles as styles } from '@/theme/styles'
import { sizes } from '@/theme/tokens'
import { formatPrice } from '@/utils/format'
import { pricedItems } from '../pricedItems'

interface CategorySummaryCardProps {
  category: RateCategory
  state: State
  /** Leave out for the whole state. */
  city?: City
  /** Prices in that place. */
  quotes: RateQuote[]
}

/** A category with its first two prices, on the City Wise Prices screen. */
export function CategorySummaryCard({ category, state, city, quotes }: CategorySummaryCardProps) {
  const { slug, title, Icon, tone } = category
  return (
    <AppCard component="div">
      <CardActionArea component={Link} to={categoryDetailPath(category, state, city)} sx={styles.link}>
        <AppAvatar Icon={Icon} tone={tone} size={sizes.avatar.lg} />
        <Box sx={styles.body}>
          <AppTypography variant="subtitle1" component="h2">
            {title}
          </AppTypography>
          {pricedItems(productsIn(slug).slice(0, 2), quotes).map(({ product: { id, name, unit }, quote }) => (
            <Stack key={id} direction="row" spacing={1} sx={styles.row}>
              <AppTypography variant="body2" color="text.secondary">
                {name}
              </AppTypography>
              <AppTypography variant="subtitle2" sx={styles.price}>
                {formatPrice(quote.price, unit)}
              </AppTypography>
            </Stack>
          ))}
        </Box>
        <ChevronRightIcon aria-hidden />
      </CardActionArea>
    </AppCard>
  )
}
