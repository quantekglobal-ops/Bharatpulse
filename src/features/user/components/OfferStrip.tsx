import Stack from '@mui/material/Stack'
import { useState } from 'react'
import { AppButton } from '@/components/common/AppButton'
import { AppCard } from '@/components/common/AppCard'
import { AppChip } from '@/components/common/AppChip'
import { AppMarquee } from '@/components/common/AppMarquee'
import { AppTypography } from '@/components/common/AppTypography'
import { getAppData } from '@/services/appDataService'
import { adPath } from '../categoryPath'
import { OfferCard } from './OfferCard'

/** An ad for a category that no longer exists has nowhere to lead, so it is left out. */
const ads = getAppData().sponsoredAds.flatMap((ad) => {
  const to = adPath(ad.categoryId)
  return to ? [{ ad, to }] : []
})

export function OfferStrip() {
  const [paused, setPaused] = useState(false)

  if (ads.length === 0) return null
  return (
    <AppCard
      aria-label="Partner Offers & Alerts"
      sx={{ pb: 2, color: 'primary.contrastText', background: (theme) => theme.palette.gradients.header }}
    >
      <Stack direction="row" spacing={1} sx={{ alignItems: 'center', flexWrap: 'wrap', px: 2, py: 1 }}>
        <AppChip label="Sponsored" color="secondary" />
        <AppTypography variant="subtitle2" component="h2" sx={{ flex: '1 1 auto' }}>
          Partner Offers &amp; Alerts
        </AppTypography>
        <AppButton
          variant="text"
          color="inherit"
          onClick={() => setPaused(!paused)}
          sx={{ flexShrink: 1, whiteSpace: 'normal' }}
        >
          {paused ? 'Resume Ads' : 'Pause Ads'}
        </AppButton>
      </Stack>
      <AppMarquee duration={32} paused={paused} copies={3}>
        {(isCopy) => ads.map(({ ad, to }) => <OfferCard key={ad.id} offer={ad} to={to} isCopy={isCopy} />)}
      </AppMarquee>
    </AppCard>
  )
}
