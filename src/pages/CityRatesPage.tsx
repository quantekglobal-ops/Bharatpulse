import { useParams, useSearchParams } from 'react-router-dom'
import { AppCard } from '@/components/common/AppCard'
import { QueryState } from '@/components/common/QueryState'
import { AsideLayout } from '@/components/layout/AsideLayout'
import { PageContainer } from '@/components/layout/PageContainer'
import { PageHeader } from '@/components/layout/PageHeader'
import { findCity } from '@/constants/locations'
import { groupsIn, productsIn } from '@/constants/products'
import { findRateCategory } from '@/constants/rateCategories'
import { routes } from '@/constants/routes'
import { MarketNote } from '@/features/rates/components/MarketNote'
import { PriceTable } from '@/features/rates/components/PriceTable'
import { RateSummaryCard } from '@/features/rates/components/RateSummaryCard'
import { SubCategoryTabs } from '@/features/rates/components/SubCategoryTabs'
import { UpdatedBar } from '@/features/rates/components/UpdatedBar'
import { useQuotes } from '@/features/rates/hooks/useRates'
import { pricedItems } from '@/features/rates/pricedItems'
import { AdSlot } from '@/features/user/components/AdSlot'
import { useAppSelector } from '@/hooks/useStore'
import type { City, RateCategory, State } from '@/interfaces/rates'
import NotFoundPage from './NotFoundPage'

interface CityRatesProps {
  state: State
  city: City
  category: RateCategory
}

/** Every item of one category in one city. */
function CityRates({ state, city, category }: CityRatesProps) {
  const [params, setParams] = useSearchParams()
  const date = useAppSelector(({ preferences }) => preferences.date)
  const query = useQuotes({ stateId: state.id, cityId: city.id, date })

  const products = productsIn(category.slug)
  const groups = groupsIn(category.slug)
  // Tabs only help when at least one group holds several items.
  const hasTabs = groups.length < products.length
  const group = groups.find((name) => name === params.get('group')) ?? groups[0]
  const visible = hasTabs ? products.filter((product) => product.group === group) : products

  return (
    <>
      <PageHeader
        title={city.name}
        subtitle={`${category.title} · ${state.name}`}
        Decoration={category.Icon}
        backTo={routes.stateRates(state.id, category.slug)}
      />
      <PageContainer>
        <AdSlot position="city-prices-banner" />
        {hasTabs && (
          <SubCategoryTabs
            names={groups}
            value={group}
            onChange={(next) => setParams({ group: next }, { replace: true })}
          />
        )}
        <QueryState query={query}>
          {({ quotes, updatedAt }) => {
            const items = pricedItems(visible, quotes)
            return (
              <AsideLayout
                top={
                  items[0] && (
                    <RateSummaryCard
                      category={category}
                      product={items[0].product}
                      state={state}
                      city={city}
                      quote={items[0].quote}
                    />
                  )
                }
                bottom={
                  <>
                    <MarketNote />
                    <UpdatedBar updatedAt={updatedAt} query={query} />
                  </>
                }
              >
                <AppCard>
                  <PriceTable label={`${category.title} · ${city.name}`} items={items} />
                </AppCard>
              </AsideLayout>
            )
          }}
        </QueryState>
      </PageContainer>
    </>
  )
}

export default function CityRatesPage() {
  const { cityId, category: slug } = useParams()
  const place = findCity(cityId)
  const category = findRateCategory(slug)
  if (!place || category?.scope !== 'local') return <NotFoundPage />
  return <CityRates {...place} category={category} />
}
