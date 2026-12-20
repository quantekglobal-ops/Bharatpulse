import CalendarMonthIcon from '@mui/icons-material/CalendarMonth'
import Box from '@mui/material/Box'
import ButtonBase from '@mui/material/ButtonBase'
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs'
import { DatePicker } from '@mui/x-date-pickers/DatePicker'
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider'
import { usePickerContext } from '@mui/x-date-pickers/hooks'
import dayjs from 'dayjs'
import { DATE_FORMAT } from '@/constants/app'
import { appDatePickerStyles as styles } from '@/theme/styles'
import { AppButton } from './AppButton'

interface AppDatePickerProps {
  label: string
  /** YYYY-MM-DD */
  value: string
  /** Text on the button that opens the calendar. With `calendar`, what screen readers say for the date. */
  displayValue: string
  min?: string
  max?: string
  onChange: (value: string) => void
  /** Narrow button without the calendar icon, for tight spaces. */
  compact?: boolean
  /** Shows the date as a tear-off calendar page: month, day and year. */
  calendar?: boolean
}

interface DateButtonProps {
  day: string
  displayValue: string
  accessibleLabel: string
  compact: boolean
  calendar: boolean
}

function DateButton({ day, displayValue, accessibleLabel, compact, calendar }: DateButtonProps) {
  const { triggerRef, setOpen } = usePickerContext()

  if (calendar) {
    const date = dayjs(day)
    return (
      <ButtonBase
        ref={triggerRef}
        aria-label={`${accessibleLabel}: ${displayValue}`}
        onClick={() => setOpen(true)}
        sx={styles.calendar}
      >
        {/* Month and day on one line, the year under them. */}
        <Box component="span" aria-hidden sx={styles.calendarTop}>
          <Box component="span" sx={styles.calendarMonth}>
            {date.format('MMM')}
          </Box>
          <span>{date.format('D')}</span>
        </Box>
        <Box component="span" aria-hidden sx={styles.calendarYear}>
          {date.format('YYYY')}
        </Box>
      </ButtonBase>
    )
  }

  return (
    <AppButton
      ref={triggerRef}
      variant="text"
      fullWidth={!compact}
      startIcon={compact ? undefined : <CalendarMonthIcon />}
      aria-label={`${accessibleLabel}: ${displayValue}`}
      onClick={() => setOpen(true)}
      sx={styles.button(compact)}
    >
      {displayValue}
    </AppButton>
  )
}

export function AppDatePicker({
  label,
  value,
  displayValue,
  min,
  max,
  onChange,
  compact = false,
  calendar = false,
}: AppDatePickerProps) {
  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <DatePicker
        label={label}
        value={dayjs(value)}
        minDate={min ? dayjs(min) : undefined}
        maxDate={max ? dayjs(max) : undefined}
        onAccept={(date) => date?.isValid() && onChange(date.format(DATE_FORMAT))}
        slots={{ field: DateButton as never }}
        slotProps={{ field: { day: value, displayValue, accessibleLabel: label, compact, calendar } as never }}
      />
    </LocalizationProvider>
  )
}
