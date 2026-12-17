import Tab from '@mui/material/Tab'
import Tabs from '@mui/material/Tabs'
import type { SvgIconComponent } from '@mui/icons-material'
import { appTabsStyles as styles } from '@/theme/styles'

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
  /** Tighter buttons, for a row of short names such as a category's items. */
  dense?: boolean
}

/** Scrollable pill-shaped tabs. */
export function AppTabs({ label, value, options, onChange, iconPosition = 'start', dense = false }: AppTabsProps) {
  return (
    <Tabs
      aria-label={label}
      value={value}
      onChange={(_, next: string) => onChange(next)}
      variant="scrollable"
      scrollButtons="auto"
      slotProps={{ indicator: { sx: styles.indicator }, list: { sx: dense ? styles.denseList : styles.list } }}
    >
      {options.map(({ value: option, label: text, Icon }) => (
        <Tab
          key={option}
          value={option}
          label={text}
          icon={Icon && <Icon aria-hidden />}
          iconPosition={iconPosition}
          sx={[styles.tab(iconPosition === 'top'), dense && styles.denseTab]}
        />
      ))}
    </Tabs>
  )
}
