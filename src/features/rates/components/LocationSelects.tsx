import LocationOnIcon from '@mui/icons-material/LocationOn'
import Grid from '@mui/material/Grid'
import { AppSelect } from '@/components/common/AppSelect'
import { states } from '@/constants/locations'
import type { City, State } from '@/interfaces/rates'
import { locationSelectsStyles as styles } from '@/theme/styles'

const ALL_CITIES = 'all'

interface LocationSelectsProps {
  state: State
  /** undefined means all cities. */
  city?: City
  onChange: (place: { stateId: string; cityId?: string }) => void
}

/** Drop-downs for a state and one or all of its cities. */
export function LocationSelects({ state, city, onChange }: LocationSelectsProps) {
  return (
    <Grid container spacing={1.5}>
      <Grid size={6}>
        <AppSelect
          label="State"
          hideLabel
          size="small"
          value={state.id}
          startAdornment={<LocationOnIcon aria-hidden color="primary" sx={styles.icon} />}
          options={states.map(({ id, name }) => ({ value: id, label: name }))}
          onChange={(stateId) => onChange({ stateId })}
        />
      </Grid>
      <Grid size={6}>
        <AppSelect
          label="City"
          hideLabel
          size="small"
          value={city?.id ?? ALL_CITIES}
          options={[
            { value: ALL_CITIES, label: 'All cities' },
            ...state.cities.map(({ id, name }) => ({ value: id, label: name })),
          ]}
          onChange={(id) => onChange({ stateId: state.id, cityId: id === ALL_CITIES ? undefined : id })}
        />
      </Grid>
    </Grid>
  )
}
