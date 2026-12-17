import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import { LATEST_DATE, PREFERENCES_KEY } from '@/constants/app'
import { isLanguage, SOURCE_LANGUAGE } from '@/constants/languages'
import type { Language } from '@/constants/languages'
import { findCity, findState, states } from '@/constants/locations'
import { DEFAULT_TEXT_SCALE, isTextScale } from '@/constants/textScale'
import type { TextScale } from '@/constants/textScale'
import { readStoredThemeName } from '@/theme/palettes'
import type { ThemeName } from '@/theme/palettes'
import { readStorage } from './storage'

interface PreferencesState {
  language: Language
  stateId: string
  /** null means the whole state. */
  cityId: string | null
  date: string
  textScale: TextScale
  /** The colour theme the user chose. */
  themeName: ThemeName
  /** The page scrolls by itself until the user pauses it. */
  autoScroll: boolean
}

/** People who turned animations off in their device settings have to start the scrolling themselves. */
const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

function readPreferences(): PreferencesState {
  const stored = (readStorage(PREFERENCES_KEY) ?? {}) as {
    language?: unknown
    stateId?: string
    cityId?: string | null
    textScale?: unknown
    autoScroll?: unknown
  }
  const storedState = findState(stored.stateId)
  const state = storedState ?? states[0]
  // First visit: start in the first state's main city.
  const place = findCity(storedState ? stored.cityId : state.cities[0].id)
  return {
    language: isLanguage(stored.language) ? stored.language : SOURCE_LANGUAGE,
    stateId: state.id,
    cityId: place?.state.id === state.id ? place.city.id : null,
    date: LATEST_DATE,
    textScale: isTextScale(stored.textScale) ? stored.textScale : DEFAULT_TEXT_SCALE,
    themeName: readStoredThemeName(),
    autoScroll: typeof stored.autoScroll === 'boolean' ? stored.autoScroll : !prefersReducedMotion(),
  }
}

const preferencesSlice = createSlice({
  name: 'preferences',
  initialState: readPreferences,
  reducers: {
    setLanguage(state, action: PayloadAction<Language>) {
      state.language = action.payload
    },
    setLocation(state, action: PayloadAction<{ stateId: string; cityId?: string }>) {
      state.stateId = action.payload.stateId
      state.cityId = action.payload.cityId ?? null
    },
    setDate(state, action: PayloadAction<string>) {
      state.date = action.payload
    },
    setTextScale(state, action: PayloadAction<TextScale>) {
      state.textScale = action.payload
    },
    setThemeName(state, action: PayloadAction<ThemeName>) {
      state.themeName = action.payload
    },
    setAutoScroll(state, action: PayloadAction<boolean>) {
      state.autoScroll = action.payload
    },
  },
})

export const { setLanguage, setLocation, setDate, setTextScale, setThemeName, setAutoScroll } = preferencesSlice.actions
export default preferencesSlice.reducer
