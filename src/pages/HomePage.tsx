import FortIcon from '@mui/icons-material/Fort'
import Box from '@mui/material/Box'
import { PageContainer } from '@/components/layout/PageContainer'
import { PageHeader } from '@/components/layout/PageHeader'
import { DateNavigator } from '@/features/rates/components/DateNavigator'
import { LocateButton } from '@/features/rates/components/LocateButton'
import { PlacePriceFeed } from '@/features/rates/components/PlacePriceFeed'
import { useCurrentPlace } from '@/features/rates/hooks/useCurrentPlace'
import { CategoryTiles } from '@/features/user/components/CategoryTiles'
import { AdSlot } from '@/features/user/components/AdSlot'
import { homeCategories } from '@/features/user/homeCategories'
import { useMarketData } from '@/features/user/hooks/useMarketData'
import { useAppSelector } from '@/hooks/useStore'
import { homePageStyles as styles } from '@/theme/styles'

export default function HomePage() {
  const { state, city } = useCurrentPlace()
  const date = useAppSelector(({ preferences }) => preferences.date)
  const { data: rows } = useMarketData()

  return (
    <>
      <PageHeader title="Discover the latest prices in India" Decoration={FortIcon} />
      <PageContainer>
        {/* One row: the date in a quarter from tablets up (at least 240px, so it stays readable), only as wide as it needs on phones; the image ads in the rest. */}
        <Box sx={styles.dateRow}>
          <DateNavigator narrow calendar />
          <AdSlot position="home-banner" />
        </Box>
        <CategoryTiles
          items={homeCategories.map((category) => ({
            category,
            count: category.countItems(rows),
            caption: category.caption,
            to: category.to(state.id),
          }))}
          layout="small"
          headingLevel="h2"
          insert={{ afterRows: 2, content: <AdSlot position="home-strip" /> }}
        />
        <PlacePriceFeed state={state} city={city} date={date} actions={<LocateButton />} />
      </PageContainer>
    </>
  )
}
