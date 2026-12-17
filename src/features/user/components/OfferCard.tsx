import Card from '@mui/material/Card'
import CardActionArea from '@mui/material/CardActionArea'
import Stack from '@mui/material/Stack'
import { AppChip } from '@/components/common/AppChip'
import { AppTypography } from '@/components/common/AppTypography'
import type { SponsoredAd } from '@/interfaces/appData'
import { offerCardStyles as styles } from '@/theme/styles'
import { adLinkProps } from '@/utils/adLink'

interface OfferCardProps {
  offer: SponsoredAd
  /** A route of the app, or a web address, opened in a new tab. */
  to: string
  /** Runs when the card is tapped, e.g. to count the click. */
  onClick?: () => void
  /** Duplicate used only for the seamless loop; kept out of the tab order. */
  isCopy: boolean
}

export function OfferCard({ offer, to, onClick, isCopy }: OfferCardProps) {
  return (
    <Card sx={styles.root}>
      <CardActionArea {...adLinkProps(to)} onClick={onClick} tabIndex={isCopy ? -1 : undefined} sx={styles.link}>
        <Stack direction="row" sx={styles.top}>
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
