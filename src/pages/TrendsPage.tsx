import BalanceIcon from '@mui/icons-material/Balance'
import Grid from '@mui/material/Grid'
import Stack from '@mui/material/Stack'
import { useState } from 'react'
import { useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { AppAvatar } from '@/components/common/AppAvatar'
import { AppCard } from '@/components/common/AppCard'
import { AppSelect } from '@/components/common/AppSelect'
import { AppTabs } from '@/components/common/AppTabs'
import { AppTypography } from '@/components/common/AppTypography'
import { QueryState } from '@/components/common/QueryState'
import { PageContainer } from '@/components/layout/PageContainer'
import { PageHeader } from '@/components/layout/PageHeader'
import { LATEST_DATE } from '@/constants/app'
import { productsIn } from '@/constants/products'
import { findRateCategory, rateCategories } from '@/constants/rateCategories'
import { routes } from '@/constants/routes'
import { DayPriceCard } from '@/features/rates/components/DayPriceCard'
import { PriceChart } from '@/features/rates/components/PriceChart'
import { PriceTable } from '@/features/rates/components/PriceTable'
import { useCurrentPlace } from '@/features/rates/hooks/useCurrentPlace'
import { useHistory, useQuotes } from '@/features/rates/hooks/useRates'
import { pricedItems } from '@/features/rates/pricedItems'
import { AdSlot } from '@/features/user/components/AdSlot'
import type { City, Product, RateCategory, State } from '@/interfaces/rates'
import { trendsPageStyles as styles } from '@/theme/styles'
import { formatPrice } from '@/utils/format'
import NotFoundPage from './NotFoundPage'

const ranges: { value: string; label: string }[] = [
  { value: '7', label: '1 Week' },
  { value: '30', label: '1 Month' },
  { value: '90', label: '3 Months' },
]

interface TrendsProps {
  category: RateCategory
  state: State
  city: City
}

/** Price history of one product in one city. */
function Trends({ category, state, city }: TrendsProps) {
  const [range, setRange] = useState('7')
  const [params, setParams] = useSearchParams()
  const navigate = useNavigate()

  const options = productsIn(category.slug)
  const product = options.find(({ id }) => id === params.get('item')) ?? options[0]
  const history = useHistory({ productId: product.id, cityId: city.id, days: Number(range) })
  const quotes = useQuotes({ stateId: state.id, cityId: city.id, date: LATEST_DATE })

  const priceOf = (item: Product, price: number) => formatPrice(price, item.unit)
  const productName = product.name

  return (
    <>
      <PageHeader
        title={`${productName} rate`}
        subtitle={category.scope === 'local' ? city.name : 'India'}
        Decoration={category.Icon}
      >
        <Grid container spacing={1.5}>
          <Grid size={6}>
            <AppSelect
              label="Category"
              hideLabel
              size="small"
              value={category.slug}
              options={rateCategories.map(({ slug, shortTitle }) => ({ value: slug, label: shortTitle }))}
              onChange={(slug) => navigate(`${routes.trends}/${slug}`, { replace: true })}
            />
          </Grid>
          <Grid size={6}>
            <AppSelect
              label="Item"
              hideLabel
              size="small"
              value={product.id}
              options={options.map(({ id, name }) => ({ value: id, label: name }))}
              onChange={(item) => setParams({ item }, { replace: true })}
            />
          </Grid>
        </Grid>
      </PageHeader>
      <PageContainer>
        <AdSlot position="trends-banner" />
        <AppTabs
          label="Period"
          value={range}
          options={ranges}
          onChange={setRange}
        />
        <Grid container spacing={2}>
          <Grid size={{ xs: 12, lg: 7 }}>
            <QueryState query={history}>
              {(points) => {
                const latest = points[points.length - 1]
                const previous = points[points.length - 2]
                return (
                  <Stack spacing={2}>
                    <AppCard aria-label="Price trend" sx={styles.chartCard}>
                      <Stack direction="row" spacing={1.5} sx={styles.chartHeader}>
                        <AppAvatar Icon={category.Icon} tone={category.tone} />
                        <AppTypography variant="h6" component="h2" sx={styles.title}>
                          {productName}
                        </AppTypography>
                        <AppTypography variant="h5" component="p" color="success.main">
                          {priceOf(product, latest.price)}
                        </AppTypography>
                      </Stack>
                      <PriceChart
                        label={`Price trend: ${productName}`}
                        product={product}
                        points={points}
                      />
                    </AppCard>
                    <Grid container spacing={1.5}>
                      <Grid size={6}>
                        <DayPriceCard label="Latest" price={priceOf(product, latest.price)} color="success" />
                      </Grid>
                      <Grid size={6}>
                        <DayPriceCard label="Day before" price={priceOf(product, previous.price)} color="primary" />
                      </Grid>
                    </Grid>
                  </Stack>
                )
              }}
            </QueryState>
          </Grid>
          <Grid size={{ xs: 12, lg: 5 }}>
            <AppCard>
              <Stack direction="row" spacing={1.5} sx={styles.detailsHeader}>
                <BalanceIcon aria-hidden color="secondary" />
                <AppTypography variant="h6" component="h2">
                  Price details
                </AppTypography>
              </Stack>
              <QueryState query={quotes}>
                {(data) => (
                  <PriceTable
                    label="Price details"
                    items={pricedItems(options, data.quotes)}
                    showDayBefore
                    highlightedId={product.id}
                  />
                )}
              </QueryState>
            </AppCard>
          </Grid>
        </Grid>
      </PageContainer>
    </>
  )
}

export default function TrendsPage() {
  const { category: slug } = useParams()
  const { state, city } = useCurrentPlace()
  const category = slug ? findRateCategory(slug) : (findRateCategory('gold-silver') ?? rateCategories[0])
  if (!category) return <NotFoundPage />
  return <Trends category={category} state={state} city={city} />
}
