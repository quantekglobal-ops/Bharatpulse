import LightbulbIcon from '@mui/icons-material/Lightbulb'
import { AppAlert } from '@/components/common/AppAlert'

export function MarketNote() {
  return (
    <AppAlert severity="info" icon={<LightbulbIcon color="secondary" />}>
      Prices are approximate and may vary across markets.
    </AppAlert>
  )
}
