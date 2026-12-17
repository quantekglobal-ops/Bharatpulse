import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import { AppTypography } from '@/components/common/AppTypography'
import type { Ad } from '@/interfaces/ad'
import { adImageSrc } from '@/services/adService'
import { adThumbStyles as styles, listPageStyles } from '@/theme/styles'

interface AdThumbProps {
  ad: Ad
}

/** An ad in the list: its banner, or its badge as a little card, beside its title. */
export function AdThumb({ ad }: AdThumbProps) {
  return (
    <Stack direction="row" spacing={1.5} sx={styles.root}>
      {ad.type === 'image' ? (
        <Box component="img" src={adImageSrc(ad.image)} alt="" loading="lazy" sx={styles.image} />
      ) : (
        <Box aria-hidden sx={styles.card}>
          {ad.badge}
        </Box>
      )}
      <Box sx={styles.text}>
        <AppTypography variant="subtitle2">{ad.title}</AppTypography>
        <AppTypography variant="caption" color="text.secondary" sx={listPageStyles.clamp}>
          {ad.type === 'image' ? ad.alt : ad.subtitle}
        </AppTypography>
      </Box>
    </Stack>
  )
}
