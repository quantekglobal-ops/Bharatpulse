import Box from '@mui/material/Box'
import Card from '@mui/material/Card'
import CardActionArea from '@mui/material/CardActionArea'
import { useTheme } from '@mui/material/styles'
import type { SxProps, Theme } from '@mui/material/styles'
import type { ResponsiveStyleValue } from '@mui/system'
import { appImageAdStyles as styles } from '@/theme/styles'
import { sizes } from '@/theme/tokens'
import { adLinkProps } from '@/utils/adLink'
import { AppChip } from './AppChip'

export interface AppImageAdProps {
  /** Image address. Keep its message in the middle: it is cropped to fill the banner. */
  src: string
  /** Image for phones, where the banner is small. Leave out to use `src`. */
  mobileSrc?: string
  /** What the image says, for screen readers and when it fails to load. */
  alt: string
  /** Route the ad opens, or a web address, opened in a new tab. */
  to: string
  /** Runs when the banner is tapped, e.g. to count the click. */
  onClick?: () => void
  /** Marks the banner as advertising. */
  label?: string
  /** eager: load now, for images that are about to be seen, such as in a carousel. */
  loading?: 'lazy' | 'eager'
  /** Banner height. Wider banners need more, or the image loses its top and bottom. */
  height?: ResponsiveStyleValue<number>
  sx?: SxProps<Theme>
}

/** Clickable banner image marked as an ad. */
export function AppImageAd({ src, mobileSrc, alt, to, onClick, label = 'Ad', loading = 'lazy', height = sizes.adBanner, sx }: AppImageAdProps) {
  const theme = useTheme()
  return (
    <Card component="aside" aria-label={label} sx={[styles.root, ...(Array.isArray(sx) ? sx : [sx])]}>
      <CardActionArea {...adLinkProps(to)} onClick={onClick}>
        <picture>
          {mobileSrc && <source media={theme.breakpoints.down('sm').replace('@media ', '')} srcSet={mobileSrc} />}
          <Box component="img" src={src} alt={alt} loading={loading} sx={styles.image(height)} />
        </picture>
      </CardActionArea>
      <AppChip label={label} size="small" sx={styles.label} />
    </Card>
  )
}
