import Box from '@mui/material/Box'
import ButtonBase from '@mui/material/ButtonBase'
import Container from '@mui/material/Container'
import Stack from '@mui/material/Stack'
import { Link } from 'react-router-dom'
import { AppTypography } from '@/components/common/AppTypography'
import { APP_NAME, APP_TAGLINE, LOGO_MARK_SRC } from '@/constants/app'
import { SOURCE_LANGUAGE } from '@/constants/languages'
import { routes } from '@/constants/routes'
import { useAppSelector } from '@/hooks/useStore'
import { siteHeaderStyles as styles } from '@/theme/styles'
import { BrandName } from './BrandName'
import { HeaderNav } from './HeaderNav'
import { LanguageMenu } from './LanguageMenu'
import { LocationLink } from './LocationLink'
import { MenuButton } from './MenuButton'
import { TextSizeControl } from './TextSizeControl'
import { ThemeMenu } from './ThemeMenu'
import { WeatherButton } from './WeatherButton'

/** The one header of every screen: menu, logo, location, weather, language, text size and theme. */
export function SiteHeader() {
  const language = useAppSelector(({ preferences }) => preferences.language)
  // Menu names are longer in the other languages and need a wider screen.
  const fullMenuFrom = language === SOURCE_LANGUAGE ? 'lg' : 'xl'
  return (
    <Box component="header" sx={styles.root}>
      <Container sx={styles.container}>
        <Stack direction="row" sx={styles.row}>
          <Box sx={styles.menuButton(fullMenuFrom)}>
            <MenuButton />
          </Box>
          <ButtonBase component={Link} to={routes.home} aria-label={`${APP_NAME}, home`} sx={styles.brand}>
            <Box component="img" src={LOGO_MARK_SRC} alt="" sx={styles.logoMark} />
            <AppTypography component="span" sx={styles.brandName}>
              <BrandName />
            </AppTypography>
            <AppTypography component="span" sx={styles.tagline}>
              {APP_TAGLINE}
            </AppTypography>
          </ButtonBase>
          <Box sx={styles.navSpace}>
            <Box sx={styles.nav(fullMenuFrom)}>
              <HeaderNav />
            </Box>
          </Box>
          <LocationLink />
          <WeatherButton />
          <LanguageMenu />
          <TextSizeControl />
          <ThemeMenu />
        </Stack>
      </Container>
    </Box>
  )
}
