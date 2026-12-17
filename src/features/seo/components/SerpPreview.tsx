import Box from '@mui/material/Box'
import { AppTypography } from '@/components/common/AppTypography'
import { SEO_LENGTH } from '@/constants/seoPages'
import { serpPreviewStyles as styles } from '@/theme/styles'

interface SerpPreviewProps {
  /** The address, e.g. infonow.in › states › telangana. */
  url: string
  title: string
  description: string
  /** Shown above, e.g. "Example: Telangana, Fuel & Gas". */
  caption: string
}

/** Cuts text where search engines usually do, adding "…". */
const cut = (text: string, max: number) => (text.length > max ? `${text.slice(0, max - 1).trimEnd()}…` : text)

/** Roughly how the page shows in Google's results, with the placeholders filled in. */
export function SerpPreview({ url, title, description, caption }: SerpPreviewProps) {
  return (
    <Box component="figure" sx={styles.root}>
      <AppTypography variant="overline" color="text.secondary" component="figcaption">
        {caption}
      </AppTypography>
      <Box sx={styles.result}>
        <AppTypography variant="caption" component="p" sx={styles.url}>
          {url}
        </AppTypography>
        <AppTypography component="p" sx={styles.title}>
          {cut(title, SEO_LENGTH.titleIdeal) || 'Page title'}
        </AppTypography>
        <AppTypography variant="body2" component="p" sx={styles.description}>
          {cut(description, SEO_LENGTH.descriptionIdeal) || 'Page description'}
        </AppTypography>
      </Box>
    </Box>
  )
}
