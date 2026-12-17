import Box from '@mui/material/Box'
import CardActionArea from '@mui/material/CardActionArea'
import { Link } from 'react-router-dom'
import { AppAvatar } from '@/components/common/AppAvatar'
import { AppCard } from '@/components/common/AppCard'
import { AppTypography } from '@/components/common/AppTypography'
import { routes } from '@/constants/routes'
import { categoryTileStyles as styles } from '@/theme/styles'
import { sizes } from '@/theme/tokens'
import type { Category } from '@/types/category'

export type TileCategory = Pick<Category, 'shortLabel' | 'tone' | 'Icon'> & { slug: string }

interface CategoryTileProps {
  category: TileCategory
  /** Left blank until it is known. */
  count?: number
  /** Shown instead of the count. */
  caption?: string
  /** Where the tile leads. Defaults to the category's live data. */
  to?: string
  /** Icon beside the text instead of above it. */
  compact?: boolean
  /** `small` fits four tiles across a phone, and puts the icon beside the text on desktops. */
  size?: 'small' | 'medium'
  headingLevel?: 'h2' | 'h3'
}

export function CategoryTile({
  category,
  // count and caption are still accepted, but not shown while the line under the name is hidden.
  to = routes.searchCategory(category.slug),
  compact = false,
  size = 'medium',
  headingLevel = 'h3',
}: CategoryTileProps) {
  const { shortLabel, tone, Icon } = category
  const isSmall = size === 'small'
  return (
    <AppCard component="div" sx={styles.root(tone)}>
      <CardActionArea component={Link} to={to} sx={styles.link(compact, isSmall)}>
        <AppAvatar Icon={Icon} tone={tone} look="solid" size={isSmall ? sizes.avatar.xs : undefined} />
        <Box>
          <AppTypography variant="subtitle2" component={headingLevel} noWrap={compact} sx={styles.name(isSmall)}>
            {shortLabel}
          </AppTypography>
          {/* Hidden: the caption or item count under the name.
          <AppTypography
            variant="caption"
            component="p"
            sx={styles.caption(tone)}
          >
            {caption ?? (count === undefined ? '\u00a0' : `${count} items`)}
          </AppTypography>
          */}
        </Box>
      </CardActionArea>
    </AppCard>
  )
}
