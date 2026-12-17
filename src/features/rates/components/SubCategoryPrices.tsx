import Grid from '@mui/material/Grid'
import { AppStatTile } from '@/components/common/AppStatTile'
import { AppTypography } from '@/components/common/AppTypography'
import { subCategoryPricesStyles as styles } from '@/theme/styles'
import { formatPrice } from '@/utils/format'
import type { PricedItem } from '../pricedItems'
import { PriceChange } from './PriceChange'

interface SubCategoryPricesProps {
  /** Sub category name. Leave out to show the prices without a heading. */
  name?: string
  items: PricedItem[]
}

/** Prices of one sub category as tiles. */
export function SubCategoryPrices({ name, items }: SubCategoryPricesProps) {
  if (items.length === 0) return null
  return (
    <div>
      {name && (
        <AppTypography variant="subtitle2" component="h4" sx={styles.heading}>
          {name}
        </AppTypography>
      )}
      <Grid container component="dl" spacing={0.75} sx={styles.tiles}>
        {items.map(({ product, quote }) => (
          <Grid key={product.id} size={{ xs: 6, sm: 4, md: 3, lg: 4 }}>
            <AppStatTile label={product.name} extra={<PriceChange change={quote.change} />}>
              {formatPrice(quote.price, product.unit)}
            </AppStatTile>
          </Grid>
        ))}
      </Grid>
    </div>
  )
}
