import LocationCityIcon from '@mui/icons-material/LocationCity'
import Box from '@mui/material/Box'
import type { ReactNode } from 'react'
import { AppAvatar } from '@/components/common/AppAvatar'
import { AppCard } from '@/components/common/AppCard'
import { QueryState } from '@/components/common/QueryState'
import { rateCategories } from '@/constants/rateCategories'
import { FeedHeader } from '@/features/user/components/FeedHeader'
import type { City, State } from '@/interfaces/rates'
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
    // The minimum height keeps the scroll position while another place loads.
    <AppCard aria-label={title} sx={{ minHeight: '100dvh' }}>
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
            {/* Two columns of bordered categories on desktops, one plain list elsewhere. */}
            <Box
              sx={{
                columnCount: { lg: 2 },
                columnGap: 2,
                p: { lg: 2 },
                '& > section': {
                  breakInside: 'avoid',
                  mb: { lg: 2 },
                  border: { lg: 1 },
                  borderColor: { lg: 'divider' },
                  borderRadius: { lg: 1 },
                  overflow: 'hidden',
                },
              }}
            >
              {rateCategories.map((category) => (
                <CategoryPrices key={category.slug} category={category} state={state} city={city} quotes={quotes} />
              ))}
            </Box>
            <Box sx={{ px: 2, pb: 2 }}>
              <UpdatedBar updatedAt={updatedAt} query={query} />
            </Box>
          </>
        )}
      </QueryState>
    </AppCard>
  )
}
