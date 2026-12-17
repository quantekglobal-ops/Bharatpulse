import Box from '@mui/material/Box'
import { APP_NAME_PARTS } from '@/constants/app'
import { brandNameStyles as styles } from '@/theme/styles'

const [first, second] = APP_NAME_PARTS

/** The app name, "info" in the text colour and "now" in the logo's orange. For dark backgrounds. */
export function BrandName() {
  return (
    // A name, so the page translator leaves it alone.
    <Box component="span" translate="no" className="notranslate" sx={styles.root}>
      {first}
      <Box component="span" sx={styles.highlight}>
        {second}
      </Box>
    </Box>
  )
}
