import Stack from '@mui/material/Stack'
import { AppChip } from '@/components/common/AppChip'
import { routes } from '@/constants/routes'
import { categories } from '@/features/user/categories'
import { getAppData } from '@/services/appDataService'
import { quickLinksStyles as styles } from '@/theme/styles'

const popular = getAppData()
  .categories.filter(({ isPopular }) => isPopular)
  .map(({ id }) => id)

export function QuickLinks() {
  return (
    <Stack
      component="nav"
      aria-label="Popular categories"
      direction="row"
      spacing={1}
      sx={styles.root}
    >
      {categories
        .filter(({ slug }) => popular.includes(slug))
        .map(({ slug, shortLabel, Icon, tone }) => (
          <AppChip
            key={slug}
            to={routes.searchCategory(slug)}
            tone={tone}
            icon={<Icon aria-hidden color="inherit" />}
            label={shortLabel}
          />
        ))}
    </Stack>
  )
}
