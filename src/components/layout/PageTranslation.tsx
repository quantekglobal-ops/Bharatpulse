import GlobalStyles from '@mui/material/GlobalStyles'
import { useEffect } from 'react'
import { SOURCE_LANGUAGE } from '@/constants/languages'
import { useNotify } from '@/hooks/useNotify'
import { useAppSelector } from '@/hooks/useStore'
import { translatePage } from '@/services/googleTranslate'

/** Shows the whole app in the chosen language, translated by Google. English loads nothing from Google. */
export function PageTranslation() {
  const language = useAppSelector(({ preferences }) => preferences.language)
  const notify = useNotify()
  const translated = language !== SOURCE_LANGUAGE

  useEffect(() => {
    if (!translated) return
    translatePage(language).catch(() =>
      notify('Translation is not available right now. Showing English.', 'warning'),
    )
  }, [language, translated, notify])

  if (!translated) return null
  // Google's bar would cover the header; the language menu does its job and names Google.
  return (
    <GlobalStyles styles={{ 'body > .skiptranslate': { display: 'none' }, body: { top: '0 !important' } }} />
  )
}
