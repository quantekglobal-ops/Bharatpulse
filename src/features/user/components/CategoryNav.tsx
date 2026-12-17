import Box from '@mui/material/Box'
import List from '@mui/material/List'
import ListItem from '@mui/material/ListItem'
import ListItemButton from '@mui/material/ListItemButton'
import { Link, useLocation } from 'react-router-dom'
import { AppAvatar } from '@/components/common/AppAvatar'
import { AppTypography } from '@/components/common/AppTypography'
import { routes } from '@/constants/routes'
import { categories } from '@/features/user/categories'
import { categoryNavStyles as styles } from '@/theme/styles'
import { sizes } from '@/theme/tokens'

/** Category links, shown in the desktop sidebar and the mobile drawer. */
export function CategoryNav({ onNavigate }: { onNavigate?: () => void }) {
  const { pathname } = useLocation()
  return (
    <Box component="nav" aria-label="Categories">
      <List disablePadding>
        {categories.map(({ slug, shortLabel, Icon, tone }) => {
          const to = routes.searchCategory(slug)
          const isActive = pathname === to
          return (
            <ListItem key={slug} disablePadding sx={styles.item}>
              <ListItemButton
                component={Link}
                to={to}
                onClick={onNavigate}
                selected={isActive}
                aria-current={isActive ? 'page' : undefined}
                sx={styles.link}
              >
                <AppAvatar Icon={Icon} tone={tone} size={sizes.avatar.xs} />
                <AppTypography variant="subtitle2" component="span">
                  {shortLabel}
                </AppTypography>
              </ListItemButton>
            </ListItem>
          )
        })}
      </List>
    </Box>
  )
}
