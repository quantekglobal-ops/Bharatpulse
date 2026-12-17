import { SOURCE_LANGUAGE } from '@/constants/languages'
import type { Language } from '@/constants/languages'
import { setLanguage } from '@/store/preferencesSlice'
import { useAppDispatch, useAppSelector } from './useStore'

/** The chosen language and a way to change it, for the language menu and Settings. */
export function useLanguageChoice() {
  const language = useAppSelector(({ preferences }) => preferences.language)
  const dispatch = useAppDispatch()

  const choose = (next: Language) => {
    if (next === language) return
    dispatch(setLanguage(next))
    // Google translates from the English page, so a translated page starts again.
    if (language !== SOURCE_LANGUAGE) window.location.reload()
  }

  return { language, choose }
}
