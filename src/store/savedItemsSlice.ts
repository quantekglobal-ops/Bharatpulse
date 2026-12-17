import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import { readStorage } from './storage'

/** The app's original key, kept so existing watchlists survive. */
export const SAVED_ITEMS_KEY = 'bharatpulse_saved_items'

function readSavedIds(): string[] {
  const stored = readStorage(SAVED_ITEMS_KEY)
  return Array.isArray(stored) ? stored.filter((id) => typeof id === 'string') : []
}

const savedItemsSlice = createSlice({
  name: 'savedItems',
  initialState: readSavedIds,
  reducers: {
    toggleSavedItem(state, { payload: id }: PayloadAction<string>) {
      return state.includes(id) ? state.filter((saved) => saved !== id) : [...state, id]
    },
    clearSavedItems() {
      return []
    },
  },
})

export const { toggleSavedItem, clearSavedItems } = savedItemsSlice.actions
export default savedItemsSlice.reducer
