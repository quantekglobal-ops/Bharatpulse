import Box from '@mui/material/Box'
import { AppImageCarousel } from '@/components/common/AppImageCarousel'
import { adPositions } from '@/constants/adPositions'
import type { AdPositionKey } from '@/constants/adPositions'
import { useCurrentPlace } from '@/features/rates/hooks/useCurrentPlace'
import { featuredAdsStyles as styles, tightBlockProps } from '@/theme/styles'
import { sizes } from '@/theme/tokens'
import { trackAdClick } from '@/services/adClickService'
import { adsFor } from '../ads'

/** Relative addresses are files in public/, served under the app's base path. */
const address = (image: string) => (/^(https?:)?\/\//.test(image) ? image : `${import.meta.env.BASE_URL}${image}`)

/** Image positions, the only ones this shows. */
type ImagePosition = {
  [K in AdPositionKey]: (typeof adPositions)[K]['type'] extends 'image' ? K : never
}[AdPositionKey]

interface FeaturedAdsProps {
  position: ImagePosition
}

/**
 * The image ads of one position, sliding one at a time. Nothing at all when the position has none.
 * Wherever it is placed, the block of the page holding it sits only 2px from the blocks above and below.
 */
export function FeaturedAds({ position }: FeaturedAdsProps) {
  const { state } = useCurrentPlace()
  const placement = adPositions[position]
  const items = adsFor(position, state.id).map(({ ad, to }) => ({
    id: ad.id,
    src: address(ad.image),
    mobileSrc: ad.mobileImage && address(ad.mobileImage),
    alt: ad.alt,
    to,
    onClick: () => trackAdClick(ad.id, position),
  }))
  if (items.length === 0) return null
  return (
    <Box {...tightBlockProps} sx={styles.root}>
      {/* Full page width needs taller banners than a column beside the date does. */}
      <AppImageCarousel
        items={items}
        label="Featured ads"
        height={'wide' in placement && placement.wide ? sizes.adBannerWide : undefined}
      />
    </Box>
  )
}

export type { ImagePosition }
