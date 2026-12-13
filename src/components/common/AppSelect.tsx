import MenuItem from '@mui/material/MenuItem'
import type { SxProps, Theme } from '@mui/material/styles'
import type { ReactNode } from 'react'
import { AppTextField } from './AppTextField'

export interface AppSelectOption {
  value: string
  label: string
}

interface AppSelectProps {
  label: string
  value: string
  options: AppSelectOption[]
  onChange: (value: string) => void
  hideLabel?: boolean
  /** small: a lower field, for bars and tight spaces. */
  size?: 'small' | 'medium'
  startAdornment?: ReactNode
  sx?: SxProps<Theme>
}

export function AppSelect({ options, onChange, ...props }: AppSelectProps) {
  return (
    <AppTextField select onChange={(event) => onChange(event.target.value)} {...props}>
      {options.map(({ value, label }) => (
        <MenuItem key={value} value={value}>
          {label}
        </MenuItem>
      ))}
    </AppTextField>
  )
}
