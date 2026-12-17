import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Link from '@mui/material/Link'
import Stack from '@mui/material/Stack'
import { Link as RouterLink } from 'react-router-dom'
import { AppTypography } from '@/components/common/AppTypography'
import { APP_NAME, APP_TAGLINE } from '@/constants/app'
import { siteFooterStyles as styles } from '@/theme/styles'
import { BrandName } from './BrandName'
import { navItems, pageLinks } from './navItems'

/** Bottom of every page on wide screens; phones have BottomNav there. */
export function SiteFooter() {
  return (
    <Box component="footer" sx={styles.root}>
      <Container sx={styles.container}>
        <Stack direction="row" sx={styles.row}>
          <div>
            <AppTypography variant="h6" component="p">
              <BrandName />
            </AppTypography>
            <AppTypography variant="caption" component="p" sx={styles.tagline}>
              {APP_TAGLINE}
            </AppTypography>
            <AppTypography variant="body2" sx={styles.note}>
              Prices are approximate and may vary across markets.
            </AppTypography>
          </div>
          <Stack component="ul" direction="row" sx={styles.links}>
            {navItems.map(({ to, label }) => (
              <li key={to}>
                <Link component={RouterLink} to={to} variant="body2" color="inherit" underline="hover">
                  {label}
                </Link>
              </li>
            ))}
          </Stack>
        </Stack>
        <Stack direction="row" sx={styles.bottom}>
          <Stack component="ul" direction="row" aria-label="About the app" sx={styles.pageLinks}>
            {pageLinks.map(({ to, label }) => (
              <li key={to}>
                <Link component={RouterLink} to={to} variant="body2" color="inherit" underline="hover">
                  {label}
                </Link>
              </li>
            ))}
          </Stack>
          <AppTypography variant="caption" sx={styles.copyright}>
            © {new Date().getFullYear()} {APP_NAME}
          </AppTypography>
        </Stack>
      </Container>
    </Box>
  )
}
