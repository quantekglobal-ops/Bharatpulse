import Box from '@mui/material/Box'
import Card from '@mui/material/Card'
import CardActionArea from '@mui/material/CardActionArea'
import { useTheme } from '@mui/material/styles'
import type { SxProps, Theme } from '@mui/material/styles'
import type { ResponsiveStyleValue } from '@mui/system'
import { Link } from 'react-router-dom'
import { AppChip } from './AppChip'

export interface AppImageAdProps {
  /** Image address. Keep its message in the middle: it is cropped to fill the banner. */
  src: string
  /** Image for phones, where the banner is small. Leave out to use `src`. */
  mobileSrc?: string
  /** What the image says, for screen readers and when it fails to load. */
  alt: string
  /** Route the ad opens. */
  to: string
  /** Marks the banner as advertising. */
  label?: string
  /** eager: load now, for images that are about to be seen, such as in a carousel. */
  loading?: 'lazy' | 'eager'
  /** Banner height. Wider banners need more, or the image loses its top and bottom. */
  height?: ResponsiveStyleValue<number>
  sx?: SxProps<Theme>
}

const DEFAULT_HEIGHT = { xs: 76, sm: 88, md: 104 }

/** Clickable banner image marked as an ad. */
export function AppImageAd({ src, mobileSrc, alt, to, label = 'Ad', loading = 'lazy', height = DEFAULT_HEIGHT, sx }: AppImageAdProps) {
  const theme = useTheme()
  return (
    <Card component="aside" aria-label={label} sx={[{ position: 'relative' }, ...(Array.isArray(sx) ? sx : [sx])]}>
      <CardActionArea component={Link} to={to}>
        <picture>
          {mobileSrc && <source media={theme.breakpoints.down('sm').replace('@media ', '')} srcSet={mobileSrc} />}
          <Box
            component="img"
            src={src}
            alt={alt}
            loading={loading}
            sx={{ display: 'block', width: '100%', height, objectFit: 'cover' }}
          />
        </picture>
      </CardActionArea>
      <AppChip
        label={label}
        size="small"
        sx={{ position: 'absolute', top: { xs: 4, sm: 8 }, right: { xs: 4, sm: 8 }, pointerEvents: 'none', bgcolor: 'background.paper' }}
      />
    </Card>
  )
}
