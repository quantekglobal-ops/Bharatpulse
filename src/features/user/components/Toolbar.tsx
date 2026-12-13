import Container from '@mui/material/Container'
import Paper from '@mui/material/Paper'
import Stack from '@mui/material/Stack'
import { ScrollControl } from '@/components/layout/ScrollControl'
import { SITE_HEADER_HEIGHT } from '@/constants/layout'
import { ScrollProgress } from './ScrollProgress'
import { SearchBar } from './SearchBar'

/** Sticky bar on feed pages: search, page scrolling and scroll progress. */
export function Toolbar() {
  return (
    <Paper square elevation={2} sx={{ position: 'sticky', top: SITE_HEADER_HEIGHT, zIndex: 'appBar' }}>
      <Container>
        <Stack direction="row" spacing={1} sx={{ py: 1, alignItems: 'center' }}>
          <SearchBar />
          <ScrollControl inline />
        </Stack>
      </Container>
      <ScrollProgress />
    </Paper>
  )
}
