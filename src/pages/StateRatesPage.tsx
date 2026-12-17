import LocationOnIcon from '@mui/icons-material/LocationOn'
import Box from '@mui/material/Box'
import Link from '@mui/material/Link'
import { Navigate, Link as RouterLink, useNavigate, useParams, useSearchParams } from 'react-router-dom'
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
import { DateNavigator } from '@/features/rates/components/DateNavigator'
import { LocationSelects } from '@/features/rates/components/LocationSelects'
import { MarketNote } from '@/features/rates/components/MarketNote'
import { PriceChange } from '@/features/rates/components/PriceChange'
import { RateSummaryCard } from '@/features/rates/components/RateSummaryCard'
import { UpdatedBar } from '@/features/rates/components/UpdatedBar'
import { useStateRates } from '@/features/rates/hooks/useRates'
import { AdSlot } from '@/features/user/components/AdSlot'
import { useAppDispatch, useAppSelector } from '@/hooks/useStore'
import type { CityRate, Product, RateCategory, State } from '@/interfaces/rates'
import { setLocation } from '@/store/preferencesSlice'
import { stateRatesPageStyles as styles, tightBlockProps } from '@/theme/styles'
import { formatIndianNumber } from '@/utils/format'
import NotFoundPage from './NotFoundPage'

interface StateRatesProps {
  state: State
  category: RateCategory
  product: Product
}

/** One product's price in every city of a state. The product is in the address: /states/:state/:category/:item. */
function StateRates({ state, category, product }: StateRatesProps) {
  const date = useAppSelector(({ preferences }) => preferences.date)
  const dispatch = useAppDispatch()
  const navigate = useNavigate()

  /**
   * Another state shows its cities here, keeping the chosen item; a city opens its own prices of this category.
   * Either way the choice becomes the user's place, as it does on the City Wise page.
   */
  const changePlace = (place: { stateId: string; cityId?: string }) => {
    dispatch(setLocation(place))
    if (place.cityId) {
      navigate(routes.cityRates(place.cityId, category.slug))
    } else if (place.stateId !== state.id) {
      navigate(routes.stateRates(place.stateId, category.slug, product.id))
    }
  }

  const options = productsIn(category.slug)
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
          sx={styles.cityLink}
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
        {/* One row, as on the City Wise page: the date, then the state and city. Only 2px below the header. */}
        <Box {...tightBlockProps} sx={styles.dateRow}>
          <DateNavigator narrow />
          <LocationSelects state={state} onChange={changePlace} />
        </Box>
        <AdSlot position="state-prices-banner" />
        <AppTabs
          dense
          label="Item"
          value={product.id}
          options={options.map(({ id, name }) => ({ value: id, label: name }))}
          onChange={(item) => navigate(routes.stateRates(state.id, category.slug, item), { replace: true })}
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
  const { stateId, category: slug, item } = useParams()
  const [params] = useSearchParams()
  const state = findState(stateId)
  const category = findRateCategory(slug)
  if (!state || category?.scope !== 'local') return <NotFoundPage />

  const options = productsIn(category.slug)
  // The old address, /states/telangana/fuel-prices?item=diesel, moves to /states/telangana/fuel-prices/diesel.
  const oldItem = params.get('item')
  if (oldItem && !item) return <Navigate to={routes.stateRates(state.id, category.slug, oldItem)} replace />
  const product = item ? options.find(({ id }) => id === item) : options[0]
  // An item this category does not have: its first item, at the category's own address.
  if (!product) return item ? <Navigate to={routes.stateRates(state.id, category.slug)} replace /> : <NotFoundPage />
  return <StateRates key={category.slug} state={state} category={category} product={product} />
}
