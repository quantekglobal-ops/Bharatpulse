import { useState } from 'react'
import { findCity } from '@/constants/locations'
import { useNotify } from '@/hooks/useNotify'
import { useAppDispatch } from '@/hooks/useStore'
import { setLocation } from '@/store/preferencesSlice'
import { nearestCityId } from '@/utils/geo'

/** Asks the device where it is and switches to the nearest listed city. The position never leaves the device. */
export function useDetectLocation() {
  const [isDetecting, setIsDetecting] = useState(false)
  const dispatch = useAppDispatch()
  const notify = useNotify()

  const detect = () => {
    // Browsers only offer this on https or localhost.
    if (!window.isSecureContext || !navigator.geolocation) {
      notify('Could not find your location. Please choose a city.', 'error')
      return
    }
    setIsDetecting(true)
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        setIsDetecting(false)
        const place = findCity(nearestCityId(coords.latitude, coords.longitude))
        if (!place) {
          notify('None of our cities is near you. Please choose a city.', 'warning')
          return
        }
        dispatch(setLocation({ stateId: place.state.id, cityId: place.city.id }))
        notify('Location set to the nearest city.')
      },
      (error) => {
        setIsDetecting(false)
        notify(
          error.code === error.PERMISSION_DENIED
            ? 'Location access is blocked. Allow it in your browser settings, or choose a city.'
            : 'Could not find your location. Please choose a city.',
          'error',
        )
      },
      { timeout: 10_000, maximumAge: 300_000 },
    )
  }

  return { detect, isDetecting }
}
