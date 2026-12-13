import LocationCityIcon from '@mui/icons-material/LocationCity'
import Box from '@mui/material/Box'
import Grid from '@mui/material/Grid'
import { QueryState } from '@/components/common/QueryState'
import { PageContainer } from '@/components/layout/PageContainer'
import { PageHeader } from '@/components/layout/PageHeader'
import { tightBlockProps } from '@/components/layout/pageSpacing'
import { rateCategories } from '@/constants/rateCategories'
import { CategorySummaryCard } from '@/features/rates/components/CategorySummaryCard'
import { DateNavigator } from '@/features/rates/components/DateNavigator'
import { LocationSelects } from '@/features/rates/components/LocationSelects'
import { UpdatedBar } from '@/features/rates/components/UpdatedBar'
import { useCurrentPlace } from '@/features/rates/hooks/useCurrentPlace'
import { useQuotes } from '@/features/rates/hooks/useRates'
import { FeaturedAds } from '@/features/user/components/FeaturedAds'
import { useAppDispatch, useAppSelector } from '@/hooks/useStore'
import { setLocation } from '@/store/preferencesSlice'

/** The main prices of every category in the chosen state or city. */
export default function CitiesPage() {
  const { state, chosenCity: city } = useCurrentPlace()
  const date = useAppSelector(({ preferences }) => preferences.date)
  const dispatch = useAppDispatch()
  const query = useQuotes({ stateId: state.id, cityId: city?.id, date })

  return (
    <>
      <PageHeader title="City Wise Prices" Decoration={LocationCityIcon} />
      <PageContainer>
        {/* One row: the date in a quarter from tablets up (at least 240px), only as wide as it needs on phones; the state and city in the rest. Only 2px below the header. */}
        <Box
          {...tightBlockProps}
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: 'auto minmax(0, 1fr)', md: 'minmax(240px, 1fr) minmax(0, 3fr)' },
            gap: { xs: 1, sm: 2 },
            alignItems: 'center',
          }}
        >
          <DateNavigator narrow />
          <LocationSelects state={state} city={city} onChange={(place) => dispatch(setLocation(place))} />
        </Box>
        <FeaturedAds wide />
        <QueryState query={query}>
          {({ quotes, updatedAt }) => (
            <>
              <Grid container component="ul" spacing={1.25}>
                {rateCategories.map((category) => (
                  <Grid key={category.slug} component="li" size={{ xs: 12, md: 6, lg: 4 }}>
                    <CategorySummaryCard category={category} state={state} city={city} quotes={quotes} />
                  </Grid>
                ))}
              </Grid>
              <UpdatedBar updatedAt={updatedAt} query={query} />
            </>
          )}
        </QueryState>
      </PageContainer>
    </>
  )
}
