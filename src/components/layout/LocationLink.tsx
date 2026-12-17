import LocationOnIcon from '@mui/icons-material/LocationOn'
import Box from '@mui/material/Box'
import { AppButton } from '@/components/common/AppButton'
import { routes } from '@/constants/routes'
import { useCurrentPlace } from '@/features/rates/hooks/useCurrentPlace'
import { locationLinkStyles as styles } from '@/theme/styles'

/** The chosen city, or the state if all its cities are chosen. Opens the page where it can be changed. */
export function LocationLink() {
  const { state, chosenCity } = useCurrentPlace()
  const { name } = chosenCity ?? state

  return (
    <AppButton
      to={routes.cities}
      variant="text"
      color="inherit"
      aria-label={`Your location: ${name}`}
      // Phones show the name under the pin.
      sx={styles.button}
    >
      <LocationOnIcon aria-hidden fontSize="small" color="secondary" />
      <Box component="span" sx={styles.name}>
        {name}
      </Box>
    </AppButton>
  )
}
