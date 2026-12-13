import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Link from '@mui/material/Link'
import Stack from '@mui/material/Stack'
import { Link as RouterLink } from 'react-router-dom'
import { AppTypography } from '@/components/common/AppTypography'
import { BrandName } from './BrandName'
import { navItems } from './navItems'

/** Bottom of every page on wide screens; phones have BottomNav there. */
export function SiteFooter() {
  return (
    <Box
      component="footer"
      sx={{ display: { xs: 'none', md: 'block' }, mt: 3, bgcolor: 'primary.dark', color: 'primary.contrastText' }}
    >
      <Container sx={{ py: 3 }}>
        <Stack direction="row" sx={{ alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 2 }}>
          <div>
            <AppTypography variant="h6" component="p">
              <BrandName />
            </AppTypography>
            <AppTypography variant="body2" sx={{ opacity: 0.85 }}>
              Prices are approximate and may vary across markets.
            </AppTypography>
          </div>
          <Stack component="ul" direction="row" sx={{ flexWrap: 'wrap', columnGap: 3, rowGap: 1 }}>
            {navItems.map(({ to, label }) => (
              <li key={to}>
                <Link component={RouterLink} to={to} variant="body2" color="inherit" underline="hover">
                  {label}
                </Link>
              </li>
            ))}
          </Stack>
        </Stack>
      </Container>
    </Box>
  )
}
