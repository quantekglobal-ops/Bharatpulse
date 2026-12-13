import Box from '@mui/material/Box'
import { AppImageCarousel } from '@/components/common/AppImageCarousel'
import { tightBlockProps } from '@/components/layout/pageSpacing'
import { getAppData } from '@/services/appDataService'
import { adPath } from '../categoryPath'

/** Relative addresses are files in public/, served under the app's base path. */
const address = (image: string) => (/^(https?:)?\/\//.test(image) ? image : `${import.meta.env.BASE_URL}${image}`)

/** Full page width needs taller banners than a column beside the date does. */
const WIDE_HEIGHT = { xs: 96, sm: 112, md: 136 }

interface FeaturedAdsProps {
  /** Across the whole page instead of in a column. */
  wide?: boolean
}

/**
 * The image ads from the app data, sliding one at a time. On Home, Cities, Trends and the state rates pages.
 * Wherever it is placed, the block of the page holding it sits only 2px from the blocks above and below.
 */
export function FeaturedAds({ wide = false }: FeaturedAdsProps) {
  // An ad for a category that no longer exists has nowhere to lead, so it is left out.
  const items = (getAppData().imageAds ?? []).flatMap((ad) => {
    const to = adPath(ad.categoryId)
    if (!to) return []
    return [
      {
        id: ad.id,
        src: address(ad.image),
        mobileSrc: ad.mobileImage && address(ad.mobileImage),
        alt: ad.alt,
        to,
      },
    ]
  })
  if (items.length === 0) return null
  return (
    <Box {...tightBlockProps} sx={{ minWidth: 0 }}>
      <AppImageCarousel items={items} label="Featured ads" height={wide ? WIDE_HEIGHT : undefined} />
    </Box>
  )
}
