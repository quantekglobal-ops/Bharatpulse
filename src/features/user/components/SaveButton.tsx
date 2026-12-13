import StarIcon from '@mui/icons-material/Star'
import StarBorderIcon from '@mui/icons-material/StarBorder'
import { AppIconButton } from '@/components/common/AppIconButton'
import { useSavedItems } from '@/features/user/hooks/useSavedItems'

export function SaveButton({ id, name }: { id: string; name: string }) {
  const { savedIds, toggleSaved } = useSavedItems()
  const isSaved = savedIds.includes(id)

  return (
    <AppIconButton
      label={`Save ${name} to watchlist`}
      aria-pressed={isSaved}
      color={isSaved ? 'secondary' : 'default'}
      onClick={() => toggleSaved(id)}
    >
      {isSaved ? <StarIcon /> : <StarBorderIcon />}
    </AppIconButton>
  )
}
