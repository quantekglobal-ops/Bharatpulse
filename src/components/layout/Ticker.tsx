import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Stack from '@mui/material/Stack'
import { AppMarquee } from '@/components/common/AppMarquee'
import { AppTypography } from '@/components/common/AppTypography'
import { broadcast } from '@/data/broadcast'
import { tickerStyles as styles } from '@/theme/styles'

/** Scrolling news line under the page title on the feed pages. */
export function Ticker() {
  return (
    <Box sx={styles.root}>
      <Container>
        <Stack direction="row" spacing={1} sx={styles.row}>
          <Box sx={styles.track}>
            <AppMarquee duration={52}>
              {() =>
                // Two messages per half, so the loop stays full on wide screens.
                [0, 1].map((copy) => (
                  <AppTypography key={copy} variant="caption" noWrap aria-hidden={copy > 0} sx={styles.message}>
                    {broadcast.message}
                  </AppTypography>
                ))
              }
            </AppMarquee>
          </Box>
        </Stack>
      </Container>
    </Box>
  )
}
