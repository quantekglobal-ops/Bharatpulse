import CalendarMonthIcon from '@mui/icons-material/CalendarMonth'
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs'
import { DatePicker } from '@mui/x-date-pickers/DatePicker'
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider'
import { usePickerContext } from '@mui/x-date-pickers/hooks'
import dayjs from 'dayjs'
import { DATE_FORMAT } from '@/constants/app'
import { AppButton } from './AppButton'

interface AppDatePickerProps {
  label: string
  /** YYYY-MM-DD */
  value: string
  /** Text on the button that opens the calendar. */
  displayValue: string
  min?: string
  max?: string
  onChange: (value: string) => void
  /** Narrow button without the calendar icon, for tight spaces. */
  compact?: boolean
}

interface DateButtonProps {
  displayValue: string
  accessibleLabel: string
  compact: boolean
}

function DateButton({ displayValue, accessibleLabel, compact }: DateButtonProps) {
  const { triggerRef, setOpen } = usePickerContext()
  return (
    <AppButton
      ref={triggerRef}
      variant="text"
      fullWidth={!compact}
      startIcon={compact ? undefined : <CalendarMonthIcon />}
      aria-label={`${accessibleLabel}: ${displayValue}`}
      onClick={() => setOpen(true)}
      sx={{
        bgcolor: 'primary.light',
        color: 'text.primary',
        borderRadius: 6,
        minWidth: 0,
        flexShrink: 1,
        whiteSpace: 'normal',
        // Compact: line breaks in the text are kept, so a date can sit on two short lines.
        ...(compact && { px: 1, lineHeight: 1.2, whiteSpace: 'pre-line', flexShrink: 0 }),
      }}
    >
      {displayValue}
    </AppButton>
  )
}

export function AppDatePicker({ label, value, displayValue, min, max, onChange, compact = false }: AppDatePickerProps) {
  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <DatePicker
        label={label}
        value={dayjs(value)}
        minDate={min ? dayjs(min) : undefined}
        maxDate={max ? dayjs(max) : undefined}
        onAccept={(date) => date?.isValid() && onChange(date.format(DATE_FORMAT))}
        slots={{ field: DateButton as never }}
        slotProps={{ field: { displayValue, accessibleLabel: label, compact } as never }}
      />
    </LocalizationProvider>
  )
}
