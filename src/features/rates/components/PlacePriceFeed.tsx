import LocationCityIcon from '@mui/icons-material/LocationCity'
import Box from '@mui/material/Box'
import type { ReactNode } from 'react'
import { AppAvatar } from '@/components/common/AppAvatar'
import { AppCard } from '@/components/common/AppCard'
import { QueryState } from '@/components/common/QueryState'
import { rateCategories } from '@/constants/rateCategories'
import { FeedHeader } from '@/features/user/components/FeedHeader'
import type { City, State } from '@/interfaces/rates'
import { placePriceFeedStyles as styles } from '@/theme/styles'
import { useQuotes } from '../hooks/useRates'
import { CategoryPrices } from './CategoryPrices'
import { UpdatedBar } from './UpdatedBar'

interface PlacePriceFeedProps {
  state: State
  /** Leave out for the state average. */
  city?: City
  date: string
  /** Shown at the right of the header. */
  actions?: ReactNode
}

/** Prices of every category in one place on one day. */
export function PlacePriceFeed({ state, city, date, actions }: PlacePriceFeedProps) {
  const query = useQuotes({ stateId: state.id, cityId: city?.id, date })
  const title = city ? `${state.name}, ${city.name}` : state.name

  return (
    <AppCard aria-label={title} sx={styles.root}>
      <FeedHeader
        icon={<AppAvatar Icon={LocationCityIcon} tone="blue" />}
        title={title}
        subtitle="Prices in all categories"
        count={query.data?.quotes.length}
        actions={actions}
      />
      <QueryState query={query}>
        {({ quotes, updatedAt }) => (
          <>
            <Box sx={styles.categories}>
              {rateCategories.map((category) => (
                <CategoryPrices key={category.slug} category={category} state={state} city={city} quotes={quotes} />
              ))}
            </Box>
            <Box sx={styles.footer}>
              <UpdatedBar updatedAt={updatedAt} query={query} />
            </Box>
          </>
        )}
      </QueryState>
    </AppCard>
  )
}
