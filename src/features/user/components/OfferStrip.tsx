//import PauseIcon from '@mui/icons-material/Pause'
//import PlayArrowIcon from '@mui/icons-material/PlayArrow'
import Stack from '@mui/material/Stack'
import { useState } from 'react'
//import { AppIconButton } from '@/components/common/AppIconButton'
import { AppCard } from '@/components/common/AppCard'
import { AppChip } from '@/components/common/AppChip'
import { AppMarquee } from '@/components/common/AppMarquee'
import { AppTypography } from '@/components/common/AppTypography'
import { adPositions } from '@/constants/adPositions'
import type { AdPositionKey } from '@/constants/adPositions'
import { offerStripStyles as styles } from '@/theme/styles'
import { useCurrentPlace } from '@/features/rates/hooks/useCurrentPlace'
import { trackAdClick } from '@/services/adClickService'
import { adsFor } from '../ads'
import { OfferCard } from './OfferCard'

/** Sponsored positions, the only ones this shows. */
export type SponsoredPosition = {
  [K in AdPositionKey]: (typeof adPositions)[K]['type'] extends 'sponsored' ? K : never
}[AdPositionKey]

interface OfferStripProps {
  position: SponsoredPosition
}

/** The sponsored ads of one position, scrolling in a strip. Nothing at all when the position has none. */
export function OfferStrip({ position }: OfferStripProps) {
  const [paused, setPaused] = useState(false)
  const { state } = useCurrentPlace()
  const ads = adsFor(position, state.id)

  if (ads.length === 0) return null
  return (
    <AppCard aria-label="Partner Offers & Alerts" sx={styles.root}>
      <Stack direction="row" spacing={1} sx={styles.header}>
        <AppChip label="Sponsored" color="secondary" />
        <AppTypography variant="subtitle2" component="h2" sx={styles.title}>
          Partner Offers &amp; Alerts
        </AppTypography>
        {/* Icon only; its name and tooltip say what it does. */}
        {/* <AppIconButton label={paused ? 'Resume ads' : 'Pause ads'} size="small" onClick={() => setPaused(!paused)}>
          {paused ? <PlayArrowIcon fontSize="small" /> : <PauseIcon fontSize="small" />}
        </AppIconButton> */}
      </Stack>
      <AppMarquee duration={32} paused={paused} copies={3}>
        {(isCopy) => ads.map(({ ad, to }) => <OfferCard key={ad.id} offer={ad} to={to} onClick={() => trackAdClick(ad.id, position)} isCopy={isCopy} />)}
      </AppMarquee>
    </AppCard>
  )
}
