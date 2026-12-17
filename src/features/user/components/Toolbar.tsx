import Container from '@mui/material/Container'
import Paper from '@mui/material/Paper'
import Stack from '@mui/material/Stack'
import { ScrollControl } from '@/components/layout/ScrollControl'
import { toolbarStyles as styles } from '@/theme/styles'
import { ScrollProgress } from './ScrollProgress'
import { SearchBar } from './SearchBar'

/** Sticky bar on feed pages: search, page scrolling and scroll progress. */
export function Toolbar() {
  return (
    <Paper square elevation={2} sx={styles.root}>
      <Container>
        <Stack direction="row" spacing={1} sx={styles.row}>
          <SearchBar />
          <ScrollControl inline />
        </Stack>
      </Container>
      <ScrollProgress />
    </Paper>
  )
}
