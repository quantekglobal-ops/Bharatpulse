import CheckIcon from '@mui/icons-material/Check'
import PaletteIcon from '@mui/icons-material/Palette'
import Box from '@mui/material/Box'
import List from '@mui/material/List'
import ListItem from '@mui/material/ListItem'
import ListItemButton from '@mui/material/ListItemButton'
import ListItemIcon from '@mui/material/ListItemIcon'
import ListItemText from '@mui/material/ListItemText'
import Menu from '@mui/material/Menu'
import MenuItem from '@mui/material/MenuItem'
import { useId, useState } from 'react'
import { AppIconButton } from '@/components/common/AppIconButton'
import { AppTypography } from '@/components/common/AppTypography'
import { useAppDispatch, useAppSelector } from '@/hooks/useStore'
import { setThemeName } from '@/store/preferencesSlice'
import { palettes, themeNames } from '@/theme/palettes'
import type { ThemeName } from '@/theme/palettes'
import { themeMenuStyles as styles } from '@/theme/styles'

/** The chosen theme and a way to change it. */
function useThemeChoice() {
  const current = useAppSelector(({ preferences }) => preferences.themeName)
  const dispatch = useAppDispatch()
  return { current, choose: (name: ThemeName) => dispatch(setThemeName(name)) }
}

function ThemeSwatch({ name }: { name: ThemeName }) {
  return <Box aria-hidden sx={styles.swatch(palettes[name])} />
}

/** Header button, at the top right, that opens the list of colour themes. */
export function ThemeMenu() {
  const [anchor, setAnchor] = useState<HTMLElement | null>(null)
  const { current, choose } = useThemeChoice()
  const menuId = useId()

  return (
    <Box sx={styles.button}>
      <AppIconButton
        label={`Theme: ${palettes[current].label}`}
        aria-haspopup="menu"
        aria-expanded={anchor !== null}
        aria-controls={anchor ? menuId : undefined}
        onClick={(event) => setAnchor(event.currentTarget)}
      >
        <PaletteIcon />
      </AppIconButton>
      <Menu id={menuId} anchorEl={anchor} open={anchor !== null} onClose={() => setAnchor(null)}>
        {themeNames.map((name) => (
          <MenuItem
            key={name}
            selected={name === current}
            onClick={() => {
              choose(name)
              setAnchor(null)
            }}
          >
            <ListItemIcon sx={styles.icon}>
              <ThemeSwatch name={name} />
            </ListItemIcon>
            <ListItemText>{palettes[name].label}</ListItemText>
            {name === current && (
              <ListItemIcon sx={styles.check}>
                <CheckIcon fontSize="small" color="primary" />
              </ListItemIcon>
            )}
          </MenuItem>
        ))}
      </Menu>
    </Box>
  )
}

/** The colour themes as a list, for the menu drawer. */
export function ThemeList() {
  const { current, choose } = useThemeChoice()
  const headingId = useId()

  return (
    <>
      <AppTypography id={headingId} variant="overline" component="h3" color="text.secondary" sx={styles.heading}>
        Theme
      </AppTypography>
      <List aria-labelledby={headingId} disablePadding>
        {themeNames.map((name) => (
          <ListItem key={name} component="div" disablePadding>
            <ListItemButton
              selected={name === current}
              aria-pressed={name === current}
              onClick={() => choose(name)}
              sx={styles.drawerItem}
            >
              <ThemeSwatch name={name} />
              <ListItemText primary={palettes[name].label} />
              {name === current && <CheckIcon fontSize="small" color="primary" />}
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </>
  )
}
