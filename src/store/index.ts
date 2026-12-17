import { configureStore } from '@reduxjs/toolkit'
import { PREFERENCES_KEY } from '@/constants/app'
import notification from './notificationSlice'
import preferences from './preferencesSlice'
import savedItems, { SAVED_ITEMS_KEY } from './savedItemsSlice'
import { writeStorage } from './storage'

export const store = configureStore({ reducer: { notification, preferences, savedItems } })

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch

let previous = store.getState()
store.subscribe(() => {
  const next = store.getState()
  if (next.savedItems !== previous.savedItems) writeStorage(SAVED_ITEMS_KEY, next.savedItems)
  if (next.preferences !== previous.preferences) {
    const { language, stateId, cityId, textScale, themeName, autoScroll } = next.preferences
    writeStorage(PREFERENCES_KEY, { language, stateId, cityId, textScale, themeName, autoScroll })
  }
  previous = next
})
