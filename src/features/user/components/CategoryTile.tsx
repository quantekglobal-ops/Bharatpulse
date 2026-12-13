import Box from '@mui/material/Box'
import CardActionArea from '@mui/material/CardActionArea'
import { Link } from 'react-router-dom'
import { AppAvatar } from '@/components/common/AppAvatar'
import { AppCard } from '@/components/common/AppCard'
import { AppTypography } from '@/components/common/AppTypography'
import { routes } from '@/constants/routes'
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
    <AppCard component="div" sx={{ height: '100%', bgcolor: (theme) => theme.palette.tones[tone].soft }}>
      <CardActionArea
        component={Link}
        to={to}
        sx={{
          height: '100%',
          display: 'flex',
          flexDirection: compact ? 'row' : isSmall ? { xs: 'column', lg: 'row' } : 'column',
          alignItems: 'center',
          // Small tiles start at the top, so icons line up even if a name wraps.
          justifyContent: isSmall ? 'flex-start' : 'center',
          gap: isSmall ? { xs: 0.5, lg: 1 } : 1,
          px: compact ? 1.5 : isSmall ? { xs: 0, lg: 1.5 } : 0.25,
          py: compact || isSmall ? 1 : 1.5,
          textAlign: compact ? 'left' : isSmall ? { xs: 'center', lg: 'left' } : 'center',
        }}
      >
        <AppAvatar Icon={Icon} tone={tone} look="solid" size={isSmall ? 32 : undefined} />
        <Box>
          <AppTypography
            variant="subtitle2"
            component={headingLevel}
            noWrap={compact}
            // Four tiles across a phone only leave room for the caption size.
            sx={{
              typography: isSmall ? { xs: 'caption', sm: 'subtitle2' } : undefined,
              overflowWrap: 'anywhere',
              hyphens: 'auto',
            }}
          >
            {shortLabel}
          </AppTypography>
          {/* Hidden: the caption or item count under the name.
          <AppTypography
            variant="caption"
            component="p"
            sx={{ color: (theme) => theme.palette.tones[tone].dark }}
          >
            {caption ?? (count === undefined ? '\u00a0' : `${count} items`)}
          </AppTypography>
          */}
        </Box>
      </CardActionArea>
    </AppCard>
  )
}
