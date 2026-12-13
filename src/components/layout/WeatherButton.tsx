import CloudIcon from '@mui/icons-material/Cloud'
import Box from '@mui/material/Box'
import Grid from '@mui/material/Grid'
import { useState } from 'react'
import { AppButton } from '@/components/common/AppButton'
import { AppDialog } from '@/components/common/AppDialog'
import { AppStatTile } from '@/components/common/AppStatTile'
import { AppTypography } from '@/components/common/AppTypography'
import { useCurrentPlace } from '@/features/rates/hooks/useCurrentPlace'
import { describeWeather } from '@/features/weather/weatherCodes'
import { useCurrentWeather } from '@/features/weather/useCurrentWeather'
import { formatTime } from '@/utils/date'

const degrees = (value: number) => `${Math.round(value)}°C`

/** Temperature in the chosen city, or in the state's main city; opens the details. */
export function WeatherButton() {
  const [open, setOpen] = useState(false)
  // With all cities of a state chosen, the state's main city stands for it.
  const { city } = useCurrentPlace()
  const { data, isError } = useCurrentWeather(city)
  const title = `Weather in ${city.name}`

  return (
    <>
      <AppButton
        variant="text"
        color="inherit"
        aria-label={data ? `${title}: ${degrees(data.temperature)}, ${describeWeather(data.code)}` : title}
        onClick={() => setOpen(true)}
        // Phones show the temperature under the cloud.
        sx={{ flexDirection: { xs: 'column', sm: 'row' }, lineHeight: { xs: 1.1, sm: 'inherit' }, gap: { xs: 0, sm: 0.5 }, px: { xs: 0.25, sm: 1 }, minWidth: 32 }}
      >
        <CloudIcon aria-hidden fontSize="small" />
        {data && (
          <Box component="span" sx={{ typography: { xs: 'caption', sm: 'button' }, lineHeight: { xs: 1.1 } }}>
            {`${Math.round(data.temperature)}°`}
          </Box>
        )}
      </AppButton>
      <AppDialog open={open} title={title} onClose={() => setOpen(false)}>
        {data ? (
          <>
            <AppTypography variant="h3" component="p">
              {degrees(data.temperature)}
            </AppTypography>
            <AppTypography variant="subtitle1">{describeWeather(data.code)}</AppTypography>
            <Grid container component="dl" spacing={1} sx={{ my: 2 }}>
              {[
                ['Feels like', degrees(data.feelsLike)],
                ['High / Low', `${degrees(data.high)} / ${degrees(data.low)}`],
                ['Humidity', `${data.humidity}%`],
                ['Wind', `${Math.round(data.windSpeed)} km/h`],
              ].map(([label, value]) => (
                <Grid key={label} size={6}>
                  <AppStatTile label={label}>{value}</AppStatTile>
                </Grid>
              ))}
            </Grid>
            <AppTypography variant="caption" color="text.secondary" component="p">
              {`Updated ${formatTime(data.time)} · Weather data by Open-Meteo.com`}
            </AppTypography>
          </>
        ) : (
          <AppTypography variant="body2">
            {isError ? 'The weather could not be loaded. Please try again later.' : 'Loading…'}
          </AppTypography>
        )}
      </AppDialog>
    </>
  )
}
