import MyLocationIcon from '@mui/icons-material/MyLocation'
import { AppIconButton } from '@/components/common/AppIconButton'
import { useDetectLocation } from '../hooks/useDetectLocation'

/** Switches the app to the city nearest to the user. */
export function LocateButton() {
  const { detect, isDetecting } = useDetectLocation()
  return (
    <AppIconButton label="Use my location" color="primary" edge="end" loading={isDetecting} onClick={detect}>
      <MyLocationIcon />
    </AppIconButton>
  )
}
