import ClearIcon from '@mui/icons-material/Clear'
import SearchIcon from '@mui/icons-material/Search'
import InputAdornment from '@mui/material/InputAdornment'
import type { SxProps, Theme } from '@mui/material/styles'
import { AppIconButton } from './AppIconButton'
import { AppTextField } from './AppTextField'

interface AppSearchFieldProps {
  /** Read out by screen readers and shown as the placeholder, e.g. "Search categories". */
  label: string
  value: string
  onChange: (value: string) => void
  sx?: SxProps<Theme>
}

/** A search box with a button that clears it. */
export function AppSearchField({ label, value, onChange, sx }: AppSearchFieldProps) {
  return (
    <AppTextField
      label={label}
      hideLabel
      placeholder={label}
      type="search"
      size="small"
      value={value}
      onChange={(event) => onChange(event.target.value)}
      sx={sx}
      startAdornment={
        <InputAdornment position="start">
          <SearchIcon color="action" aria-hidden />
        </InputAdornment>
      }
      endAdornment={
        value && (
          <InputAdornment position="end">
            <AppIconButton label="Clear search" size="small" edge="end" onClick={() => onChange('')}>
              <ClearIcon fontSize="small" />
            </AppIconButton>
          </InputAdornment>
        )
      }
    />
  )
}
