import LocationOnIcon from '@mui/icons-material/LocationOn'
import Link from '@mui/material/Link'
import { Link as RouterLink, useParams, useSearchParams } from 'react-router-dom'
import { AppCard } from '@/components/common/AppCard'
import { AppTable } from '@/components/common/AppTable'
import type { AppTableColumn } from '@/components/common/AppTable'
import { AppTabs } from '@/components/common/AppTabs'
import { AppTypography } from '@/components/common/AppTypography'
import { QueryState } from '@/components/common/QueryState'
import { AsideLayout } from '@/components/layout/AsideLayout'
import { PageContainer } from '@/components/layout/PageContainer'
import { PageHeader } from '@/components/layout/PageHeader'
import { findState } from '@/constants/locations'
import { productsIn } from '@/constants/products'
import { findRateCategory } from '@/constants/rateCategories'
import { routes } from '@/constants/routes'
import { MarketNote } from '@/features/rates/components/MarketNote'
import { PriceChange } from '@/features/rates/components/PriceChange'
import { RateSummaryCard } from '@/features/rates/components/RateSummaryCard'
import { UpdatedBar } from '@/features/rates/components/UpdatedBar'
import { useStateRates } from '@/features/rates/hooks/useRates'
import { FeaturedAds } from '@/features/user/components/FeaturedAds'
import { useAppSelector } from '@/hooks/useStore'
import type { CityRate, RateCategory, State } from '@/interfaces/rates'
import { formatIndianNumber } from '@/utils/format'
import NotFoundPage from './NotFoundPage'

interface StateRatesProps {
  state: State
  category: RateCategory
}

/** One product's price in every city of a state. */
function StateRates({ state, category }: StateRatesProps) {
  const [params, setParams] = useSearchParams()
  const date = useAppSelector(({ preferences }) => preferences.date)

  const options = productsIn(category.slug)
  const product = options.find(({ id }) => id === params.get('item')) ?? options[0]
  const query = useStateRates({ productId: product.id, stateId: state.id, date })
  const cityName = (cityId: string) =>
    state.cities.find(({ id }) => id === cityId)?.name ?? cityId

  const columns: AppTableColumn<CityRate>[] = [
    {
      id: 'city',
      label: 'City',
      render: ({ cityId }) => (
        <Link
          component={RouterLink}
          to={routes.cityRates(cityId, category.slug)}
          variant="subtitle2"
          underline="hover"
          color="text.primary"
          sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.75, minHeight: 32 }}
        >
          <LocationOnIcon aria-hidden color="primary" fontSize="small" />
          {cityName(cityId)}
        </Link>
      ),
    },
    {
      id: 'price',
      label: `Price (₹/${product.unit})`,
      align: 'right',
      render: ({ price }) => (
        <AppTypography variant="subtitle2" component="span">
          ₹{formatIndianNumber(price)}
        </AppTypography>
      ),
    },
    {
      id: 'change',
      label: 'Change',
      align: 'right',
      render: ({ change }) => <PriceChange change={change} />,
    },
  ]

  return (
    <>
      <PageHeader
        title={state.name}
        subtitle={`${category.title} · City Wise`}
        Decoration={category.Icon}
        backTo={routes.statesFor(category.slug)}
      />
      <PageContainer>
        <FeaturedAds wide />
        <AppTabs
          label="Item"
          value={product.id}
          options={options.map(({ id, name }) => ({ value: id, label: name }))}
          onChange={(item) => setParams({ item }, { replace: true })}
        />
        <QueryState query={query}>
          {({ average, cities, updatedAt }) => (
            <AsideLayout
              top={<RateSummaryCard category={category} product={product} state={state} quote={average} />}
              bottom={
                <>
                  <MarketNote />
                  <UpdatedBar updatedAt={updatedAt} query={query} />
                </>
              }
            >
              <AppCard>
                <AppTable
                  label={`${product.name} · ${state.name}`}
                  columns={columns}
                  rows={cities}
                  getRowKey={({ cityId }) => cityId}
                />
              </AppCard>
            </AsideLayout>
          )}
        </QueryState>
      </PageContainer>
    </>
  )
}

export default function StateRatesPage() {
  const { stateId, category: slug } = useParams()
  const state = findState(stateId)
  const category = findRateCategory(slug)
  if (!state || category?.scope !== 'local') return <NotFoundPage />
  return <StateRates state={state} category={category} />
}
