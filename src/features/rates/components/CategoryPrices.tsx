import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import { groupsIn, productsIn } from '@/constants/products'
import { categoryDetailPath } from '@/constants/routes'
import { FeedSectionHeader } from '@/features/user/components/FeedSectionHeader'
import type { City, RateCategory, RateQuote, State } from '@/interfaces/rates'
import { categoryPricesStyles as styles } from '@/theme/styles'
import { pricedItems } from '../pricedItems'
import { SubCategoryPrices } from './SubCategoryPrices'

interface CategoryPricesProps {
  category: RateCategory
  state: State
  /** Leave out for the whole state. */
  city?: City
  /** Prices in that place. */
  quotes: RateQuote[]
}

/** Every price of one category in one place, under its sub categories. */
export function CategoryPrices({ category, state, city, quotes }: CategoryPricesProps) {
  const products = productsIn(category.slug)
  const items = pricedItems(products, quotes)
  if (items.length === 0) return null

  const groups = groupsIn(category.slug)
  // With one item each, sub category headings would only repeat the item names.
  const hasHeadings = groups.length < products.length

  return (
    <Box component="section" aria-label={category.title}>
      <FeedSectionHeader
        title={category.title}
        count={items.length}
        to={categoryDetailPath(category, state, city)}
      />
      <Stack spacing={1.5} sx={styles.list}>
        {hasHeadings ? (
          groups.map((group) => (
            <SubCategoryPrices
              key={group}
              name={group}
              items={items.filter(({ product }) => product.group === group)}
            />
          ))
        ) : (
          <SubCategoryPrices items={items} />
        )}
      </Stack>
    </Box>
  )
}
