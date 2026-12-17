import CloseIcon from '@mui/icons-material/Close'
import SearchIcon from '@mui/icons-material/Search'
import Box from '@mui/material/Box'
import { useEffect, useRef } from 'react'
import { AppButton } from '@/components/common/AppButton'
import { AppIconButton } from '@/components/common/AppIconButton'
import { AppTextField } from '@/components/common/AppTextField'
import { AppTooltip } from '@/components/common/AppTooltip'
import { categories } from '@/features/user/categories'
import { useSearchNavigation } from '@/features/user/hooks/useSearchNavigation'
import { searchBarStyles as styles } from '@/theme/styles'

export function SearchBar() {
  const { query, scope, keepsFocus, setQuery, toggleScope } = useSearchNavigation()
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (keepsFocus) inputRef.current?.focus()
  }, [keepsFocus])

  const clear = () => {
    setQuery('')
    inputRef.current?.focus()
  }

  return (
    <Box
      component="form"
      role="search"
      onSubmit={(event) => {
        event.preventDefault()
        inputRef.current?.blur()
      }}
      sx={styles.root}
    >
      <AppTextField
        inputRef={inputRef}
        size="small"
        label={scope === 'category' ? 'Search this category' : 'Search all categories'}
        hideLabel
        placeholder="Search fuel, gold, stocks, news…"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        slotProps={{ htmlInput: { enterKeyHint: 'search' }, input: { sx: styles.input } }}
        startAdornment={<SearchIcon aria-hidden color="action" sx={styles.icon} />}
        endAdornment={
          <>
            {query && (
              <AppIconButton label="Clear search" size="small" onClick={clear} sx={styles.clear}>
                <CloseIcon fontSize="small" />
              </AppIconButton>
            )}
            {scope && (
              <AppTooltip
                title={scope === 'all' ? 'Search one category' : `Search all ${categories.length} categories`}
              >
                <AppButton
                  size="small"
                  variant={scope === 'all' ? 'contained' : 'outlined'}
                  onClick={toggleScope}
                  sx={styles.scope}
                >
                  {scope === 'all' ? `All ${categories.length}` : 'Tab'}
                </AppButton>
              </AppTooltip>
            )}
          </>
        }
      />
    </Box>
  )
}
