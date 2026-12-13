import CurrencyRupeeIcon from '@mui/icons-material/CurrencyRupee'
import Box from '@mui/material/Box'
import ButtonBase from '@mui/material/ButtonBase'
import Container from '@mui/material/Container'
import Stack from '@mui/material/Stack'
import { Link } from 'react-router-dom'
import { AppAvatar } from '@/components/common/AppAvatar'
import { AppTypography } from '@/components/common/AppTypography'
import { SOURCE_LANGUAGE } from '@/constants/languages'
import { SITE_HEADER_HEIGHT } from '@/constants/layout'
import { routes } from '@/constants/routes'
import { NotificationsButton } from '@/features/rates/components/NotificationsButton'
import { useAppSelector } from '@/hooks/useStore'
import { BrandName } from './BrandName'
import { HeaderNav } from './HeaderNav'
import { LanguageMenu } from './LanguageMenu'
import { LocationLink } from './LocationLink'
import { MenuButton } from './MenuButton'
import { TextSizeControl } from './TextSizeControl'
import { WeatherButton } from './WeatherButton'

/** Narrowest screen, at 100% text, with room for the app name beside the logo. */
const BRAND_NAME_MIN_WIDTH = 380

/** The one header of every screen: menu, logo, location, weather, language, text size and notifications. */
export function SiteHeader() {
  const language = useAppSelector(({ preferences }) => preferences.language)
  // Menu names are longer in the other languages and need a wider screen.
  const fullMenuFrom = language === SOURCE_LANGUAGE ? 'lg' : 'xl'
  // Narrow phones only have room for the logo symbol, sooner with larger text.
  const textScale = useAppSelector(({ preferences }) => preferences.textScale)
  const brandNameFrom = Math.round((BRAND_NAME_MIN_WIDTH * textScale) / 100)

  return (
    <Box
      component="header"
      sx={{
        position: 'sticky',
        top: 0,
        // Above the sticky search bar of the feed pages.
        zIndex: (theme) => theme.zIndex.appBar + 1,
        bgcolor: 'primary.dark',
        color: 'primary.contrastText',
      }}
    >
      <Container sx={{ px: { xs: 1, sm: 2, lg: 3 } }}>
        <Stack
          direction="row"
          sx={{
            alignItems: 'center',
            height: SITE_HEADER_HEIGHT,
            columnGap: { xs: 0.25, sm: 1 },
            // Everything has to fit in one row, also on a 320px screen.
            '& .MuiButtonBase-root': { minHeight: 40 },
            '& .MuiIconButton-root': { minWidth: { xs: 36, sm: 40 }, p: 0.5 },
          }}
        >
          <Box sx={{ display: { [fullMenuFrom]: 'none' }, flexShrink: 0 }}>
            <MenuButton />
          </Box>
          <ButtonBase component={Link} to={routes.home} sx={{ gap: 0.75, borderRadius: 1, flexShrink: 1, minWidth: 32, overflow: 'hidden' }}>
            <AppAvatar Icon={CurrencyRupeeIcon} tone="amber" look="solid" size={32} />
            <AppTypography
              component="span"
              noWrap
              sx={{
                // Two short lines on phones.
                typography: { xs: 'subtitle2', sm: 'h5' },
                lineHeight: { xs: 1.15, sm: 1.15 },
                textAlign: 'left',
                // The name is longer in some languages.
                maxWidth: { xs: 80, sm: 260 },
                [`@media (max-width: ${brandNameFrom - 0.05}px)`]: { display: 'none' },
                '& .MuiBox-root': { display: { xs: 'block', sm: 'inline' } },
              }}
            >
              <BrandName />
            </AppTypography>
          </ButtonBase>
          <Box sx={{ flex: '1 1 0', minWidth: 0 }}>
            <Box sx={{ display: { xs: 'none', [fullMenuFrom]: 'block' } }}>
              <HeaderNav />
            </Box>
          </Box>
          <LocationLink />
          <WeatherButton />
          <LanguageMenu />
          <TextSizeControl />
          <NotificationsButton />
        </Stack>
      </Container>
    </Box>
  )
}
