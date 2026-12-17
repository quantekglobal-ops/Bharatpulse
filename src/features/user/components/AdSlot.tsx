import { adPositions } from '@/constants/adPositions'
import type { AdPositionKey } from '@/constants/adPositions'
import { FeaturedAds } from './FeaturedAds'
import type { ImagePosition } from './FeaturedAds'
import { OfferStrip } from './OfferStrip'
import type { SponsoredPosition } from './OfferStrip'

interface AdSlotProps {
  position: AdPositionKey
}

/**
 * The ads of one position on a screen, in the position's display: sliding banners for image ads, a scrolling strip
 * for sponsored ads. Nothing at all when no ads run there.
 */
export function AdSlot({ position }: AdSlotProps) {
  return adPositions[position].type === 'image' ? (
    <FeaturedAds position={position as ImagePosition} />
  ) : (
    <OfferStrip position={position as SponsoredPosition} />
  )
}
