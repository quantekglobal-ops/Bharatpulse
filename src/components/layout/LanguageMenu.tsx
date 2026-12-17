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
import { languages } from '@/constants/languages'
import type { Language } from '@/constants/languages'
import { useLanguageChoice } from '@/hooks/useLanguageChoice'
import { languageMenuStyles as styles } from '@/theme/styles'

export function LanguageMenu() {
  const [anchor, setAnchor] = useState<HTMLElement | null>(null)
  const { language, choose: chooseLanguage } = useLanguageChoice()
  const menuId = useId()

  const choose = (next: Language) => {
    setAnchor(null)
    chooseLanguage(next)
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
        sx={styles.button}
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
              <ListItemIcon sx={styles.check}>
                <CheckIcon fontSize="small" color="primary" />
              </ListItemIcon>
            )}
          </MenuItem>
        ))}
        <AppTypography component="li" role="none" variant="caption" color="text.secondary" translate="no" sx={styles.credit}>
          Translated by Google
        </AppTypography>
      </Menu>
    </>
  )
}
