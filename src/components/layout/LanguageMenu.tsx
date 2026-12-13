import CheckIcon from '@mui/icons-material/Check'
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown'
import LanguageIcon from '@mui/icons-material/Language'
import ListItemIcon from '@mui/material/ListItemIcon'
import ListItemText from '@mui/material/ListItemText'
import Menu from '@mui/material/Menu'
import MenuItem from '@mui/material/MenuItem'
import { useId, useState } from 'react'
import { AppButton } from '@/components/common/AppButton'
import { AppTypography } from '@/components/common/AppTypography'
import { languages, SOURCE_LANGUAGE } from '@/constants/languages'
import type { Language } from '@/constants/languages'
import { useAppDispatch, useAppSelector } from '@/hooks/useStore'
import { setLanguage } from '@/store/preferencesSlice'

export function LanguageMenu() {
  const [anchor, setAnchor] = useState<HTMLElement | null>(null)
  const language = useAppSelector(({ preferences }) => preferences.language)
  const dispatch = useAppDispatch()
  const menuId = useId()

  const choose = (next: Language) => {
    setAnchor(null)
    if (next === language) return
    dispatch(setLanguage(next))
    // Google translates from the English page, so a translated page starts again.
    if (language !== SOURCE_LANGUAGE) window.location.reload()
  }

  return (
    <>
      <AppButton
        variant="outlined"
        color="inherit"
        startIcon={<LanguageIcon />}
        endIcon={<KeyboardArrowDownIcon />}
        aria-label={`Language: ${languages[language]}`}
        aria-haspopup="menu"
        aria-expanded={anchor !== null}
        aria-controls={anchor ? menuId : undefined}
        onClick={(event) => setAnchor(event.currentTarget)}
        sx={{
          borderRadius: 6,
          borderColor: { xs: 'transparent', sm: 'currentcolor' },
          px: { xs: 0, sm: 1.5 },
          minWidth: 36,
          // Phones only have room for the symbol.
          '& .MuiButton-startIcon': { ml: 0, mr: { xs: 0, sm: 1 } },
          '& .MuiButton-endIcon, & > span[translate]': { display: { xs: 'none', sm: 'inherit' } },
        }}
      >
        <span translate="no">{languages[language]}</span>
      </AppButton>
      <Menu id={menuId} anchorEl={anchor} open={anchor !== null} onClose={() => setAnchor(null)}>
        {(Object.keys(languages) as Language[]).map((option) => (
          <MenuItem
            key={option}
            lang={option}
            translate="no"
            selected={option === language}
            onClick={() => choose(option)}
          >
            <ListItemText>{languages[option]}</ListItemText>
            {option === language && (
              <ListItemIcon sx={{ pl: 2 }}>
                <CheckIcon fontSize="small" color="primary" />
              </ListItemIcon>
            )}
          </MenuItem>
        ))}
        <AppTypography component="li" role="none" variant="caption" color="text.secondary" translate="no" sx={{ px: 2, pt: 1 }}>
          Translated by Google
        </AppTypography>
      </Menu>
    </>
  )
}
