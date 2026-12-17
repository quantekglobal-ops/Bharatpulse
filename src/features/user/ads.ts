import dayjs from 'dayjs'
import { adPositions } from '@/constants/adPositions'
import type { AdPositionKey } from '@/constants/adPositions'
import type { Ad, ImageAd, SponsoredAd } from '@/interfaces/appData'
import { getAppData } from '@/services/appDataService'
import { adPath } from './categoryPath'

export interface PlacedAd<T extends Ad> {
  ad: T
  /** A route of the app, or a web address. */
  to: string
}

const isRunning = ({ startDate, endDate }: Ad, today: string) =>
  (!startDate || startDate <= today) && (!endDate || endDate >= today)

/**
 * The ads to show in a position today, in list order, with where each leads. Ads of the other kind, ads out of their
 * dates and ads with nowhere to lead (a category that no longer exists, and no web page) are left out.
 */
export function adsFor<T extends AdPositionKey>(
  position: T,
  stateId: string,
): PlacedAd<(typeof adPositions)[T]['type'] extends 'image' ? ImageAd : SponsoredAd>[] {
  const { type } = adPositions[position]
  const today = dayjs().format('YYYY-MM-DD')
  return getAppData().ads.flatMap((ad) => {
    if (ad.type !== type || !ad.positions.includes(position) || !isRunning(ad, today)) return []
    const to = (ad.categoryId && adPath(ad.categoryId, stateId)) || ad.url
    // The type check above matches the position's kind.
    return to ? [{ ad: ad as never, to }] : []
  })
}
