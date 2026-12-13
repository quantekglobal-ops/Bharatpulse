import { useNotify } from '@/hooks/useNotify'
import { useAppDispatch, useAppSelector } from '@/hooks/useStore'
import { toggleSavedItem } from '@/store/savedItemsSlice'

export function useSavedItems() {
  const savedIds = useAppSelector((state) => state.savedItems)
  const dispatch = useAppDispatch()
  const notify = useNotify()

  const toggleSaved = (id: string) => {
    notify(savedIds.includes(id) ? 'Removed from Watchlist' : 'Pinned to Saved Watchlist')
    dispatch(toggleSavedItem(id))
  }

  return { savedIds, toggleSaved }
}
