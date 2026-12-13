import LocationOnIcon from '@mui/icons-material/LocationOn'
import Box from '@mui/material/Box'
import { AppButton } from '@/components/common/AppButton'
import { routes } from '@/constants/routes'
import { useCurrentPlace } from '@/features/rates/hooks/useCurrentPlace'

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
      sx={{ flexDirection: { xs: 'column', sm: 'row' }, lineHeight: { xs: 1.1, sm: 'inherit' }, gap: { xs: 0, sm: 0.25 }, px: { xs: 0.25, sm: 1 }, minWidth: 36, maxWidth: { xs: 72, sm: 'none' }, flexShrink: 1 }}
    >
      <LocationOnIcon aria-hidden fontSize="small" color="secondary" />
      <Box component="span" sx={{ typography: { xs: 'caption', sm: 'button' }, lineHeight: { xs: 1.1 }, maxWidth: '100%', overflow: 'hidden', textOverflow: 'ellipsis' }}>
        {name}
      </Box>
    </AppButton>
  )
}
