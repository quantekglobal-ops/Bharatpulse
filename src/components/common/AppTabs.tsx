import Tab from '@mui/material/Tab'
import Tabs from '@mui/material/Tabs'
import type { SvgIconComponent } from '@mui/icons-material'

export interface AppTabOption {
  value: string
  label: string
  Icon?: SvgIconComponent
}

interface AppTabsProps {
  /** Accessible name for the group of tabs. */
  label: string
  value: string
  options: AppTabOption[]
  onChange: (value: string) => void
  iconPosition?: 'start' | 'top'
}

/** Scrollable pill-shaped tabs. */
export function AppTabs({ label, value, options, onChange, iconPosition = 'start' }: AppTabsProps) {
  return (
    <Tabs
      aria-label={label}
      value={value}
      onChange={(_, next: string) => onChange(next)}
      variant="scrollable"
      scrollButtons="auto"
      slotProps={{ indicator: { sx: { display: 'none' } }, list: { sx: { gap: 1 } } }}
    >
      {options.map(({ value: option, label: text, Icon }) => (
        <Tab
          key={option}
          value={option}
          label={text}
          icon={Icon && <Icon aria-hidden />}
          iconPosition={iconPosition}
          sx={{
            minHeight: iconPosition === 'top' ? 68 : 48,
            minWidth: 84,
            px: 2,
            border: 1,
            borderColor: 'divider',
            borderRadius: 1,
            bgcolor: 'background.paper',
            color: 'text.primary',
            '&.Mui-selected': {
              bgcolor: 'primary.main',
              borderColor: 'primary.main',
              color: 'primary.contrastText',
            },
            '&.Mui-focusVisible': { boxShadow: 'inset 0 0 0 3px', color: 'secondary.main' },
          }}
        />
      ))}
    </Tabs>
  )
}
