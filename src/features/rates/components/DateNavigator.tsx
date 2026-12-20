import ChevronLeftIcon from '@mui/icons-material/ChevronLeft'
import ChevronRightIcon from '@mui/icons-material/ChevronRight'
import Stack from '@mui/material/Stack'
import { useTheme } from '@mui/material/styles'
import useMediaQuery from '@mui/material/useMediaQuery'
import dayjs from 'dayjs'
import { AppDatePicker } from '@/components/common/AppDatePicker'
import { AppIconButton } from '@/components/common/AppIconButton'
import { DATE_FORMAT, HISTORY_DAYS, LATEST_DATE } from '@/constants/app'
import { useAppDispatch, useAppSelector } from '@/hooks/useStore'
import { setDate } from '@/store/preferencesSlice'
import { dateNavigatorStyles as styles } from '@/theme/styles'
import { formatDate } from '@/utils/date'

const shift = (date: string, days: number) => dayjs(date).add(days, 'day').format(DATE_FORMAT)
const OLDEST_DATE = shift(LATEST_DATE, 1 - HISTORY_DAYS)

interface DateNavigatorProps {
  /** On phones and tablets: slim arrows either side of a short date on two lines, to fit a narrow column. */
  narrow?: boolean
  /** With `narrow`, on phones and tablets: the date as a small calendar page (month, day, year). */
  calendar?: boolean
}


/** Chooses the day whose rates are shown on the City Wise Prices screen. */
export function DateNavigator({ narrow = false, calendar = false }: DateNavigatorProps) {
  const date = useAppSelector((state) => state.preferences.date)
  const dispatch = useAppDispatch()
  const theme = useTheme()
  const isNarrow = useMediaQuery(theme.breakpoints.down('md')) && narrow

  const isToday = date === dayjs().format(DATE_FORMAT)
  let suffix = ''
  if (isToday) suffix = ' (Today)'
  else if (date === LATEST_DATE) suffix = ' (Latest)'

  const previous = (
    <AppIconButton
      label="Previous day"
      size={isNarrow ? 'small' : 'medium'}
      sx={isNarrow ? styles.slimArrow : undefined}
      disabled={date <= OLDEST_DATE}
      onClick={() => dispatch(setDate(shift(date, -1)))}
    >
      <ChevronLeftIcon />
    </AppIconButton>
  )
  const next = (
    <AppIconButton
      label="Next day"
      size={isNarrow ? 'small' : 'medium'}
      sx={isNarrow ? styles.slimArrow : undefined}
      disabled={date >= LATEST_DATE}
      onClick={() => dispatch(setDate(shift(date, 1)))}
    >
      <ChevronRightIcon />
    </AppIconButton>
  )

  if (isNarrow) {
    return (
      <Stack direction="row" sx={styles.narrow}>
        {previous}
        <AppDatePicker
          compact
          calendar={calendar}
          label="Choose a date"
          value={date}
          displayValue={calendar ? `${formatDate(date)}${suffix}` : dayjs(date).format('DD MMM[\n]YYYY')}
          min={OLDEST_DATE}
          max={LATEST_DATE}
          onChange={(next) => dispatch(setDate(next))}
        />
        {next}
      </Stack>
    )
  }

  return (
    <Stack direction="row" spacing={{ xs: 0, sm: 1 }} sx={styles.wide}>
      {previous}
      <AppDatePicker
        label="Choose a date"
        value={date}
        displayValue={`${formatDate(date)}${suffix}`}
        min={OLDEST_DATE}
        max={LATEST_DATE}
        onChange={(next) => dispatch(setDate(next))}
      />
      {next}
    </Stack>
  )
}
