import Card from '@mui/material/Card'
import CardActionArea from '@mui/material/CardActionArea'
import Stack from '@mui/material/Stack'
import { Link } from 'react-router-dom'
import { AppChip } from '@/components/common/AppChip'
import { AppTypography } from '@/components/common/AppTypography'
import type { SponsoredAd } from '@/interfaces/appData'

interface OfferCardProps {
  offer: SponsoredAd
  to: string
  /** Duplicate used only for the seamless loop; kept out of the tab order. */
  isCopy: boolean
}

export function OfferCard({ offer, to, isCopy }: OfferCardProps) {
  return (
    <Card sx={{ width: 288, mr: 1.25 }}>
      <CardActionArea
        component={Link}
        to={to}
        tabIndex={isCopy ? -1 : undefined}
        sx={{ height: '100%', p: 1.5 }}
      >
        <Stack direction="row" sx={{ alignItems: 'center', justifyContent: 'space-between', mb: 0.75 }}>
          <AppChip label={offer.badge} tone="amber" />
          <AppTypography variant="caption" color="text.secondary">
            Ad
          </AppTypography>
        </Stack>
        <AppTypography variant="subtitle2" component="h3">
          {offer.title}
        </AppTypography>
        <AppTypography variant="caption" component="p" color="text.secondary">
          {offer.subtitle}
        </AppTypography>
      </CardActionArea>
    </Card>
  )
}
