import FortIcon from '@mui/icons-material/Fort'
import Box from '@mui/material/Box'
import { PageContainer } from '@/components/layout/PageContainer'
import { PageHeader } from '@/components/layout/PageHeader'
import { DateNavigator } from '@/features/rates/components/DateNavigator'
import { LocateButton } from '@/features/rates/components/LocateButton'
import { PlacePriceFeed } from '@/features/rates/components/PlacePriceFeed'
import { useCurrentPlace } from '@/features/rates/hooks/useCurrentPlace'
import { CategoryTiles } from '@/features/user/components/CategoryTiles'
import { FeaturedAds } from '@/features/user/components/FeaturedAds'
import { OfferStrip } from '@/features/user/components/OfferStrip'
import { homeCategories } from '@/features/user/homeCategories'
import { useMarketData } from '@/features/user/hooks/useMarketData'
import { useAppSelector } from '@/hooks/useStore'

export default function HomePage() {
  const { state, city } = useCurrentPlace()
  const date = useAppSelector(({ preferences }) => preferences.date)
  const { data: rows } = useMarketData()

  return (
    <>
      <PageHeader title="Get latest prices & rates across India" Decoration={FortIcon} />
      <PageContainer>
        {/* One row: the date in a quarter from tablets up (at least 240px, so it stays readable), only as wide as it needs on phones; the image ads in the rest. */}
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: 'auto minmax(0, 1fr)', md: 'minmax(240px, 1fr) minmax(0, 3fr)' },
            gap: { xs: 1, sm: 2 },
            alignItems: 'center',
          }}
        >
          <DateNavigator narrow />
          <FeaturedAds />
        </Box>
        <CategoryTiles
          items={homeCategories.map((category) => ({
            category,
            count: category.countItems(rows),
            caption: category.caption,
            to: category.to,
          }))}
          layout="small"
          headingLevel="h2"
          insert={{ afterRows: 2, content: <OfferStrip /> }}
        />
        <PlacePriceFeed state={state} city={city} date={date} actions={<LocateButton />} />
      </PageContainer>
    </>
  )
}
