import { languages, SOURCE_LANGUAGE } from '@/constants/languages'
import type { Language } from '@/constants/languages'
import { keepTranslatedTextInSync } from '@/utils/translatedText'

const CALLBACK = 'onGoogleTranslateReady'

declare global {
  interface Window {
    [CALLBACK]?: () => void
    google?: {
      translate: {
        TranslateElement: new (
          options: { pageLanguage: string; includedLanguages: string; autoDisplay: boolean },
          container: HTMLElement,
        ) => unknown
      }
    }
  }
}

let loading: Promise<void> | undefined

function loadTranslator(): Promise<void> {
  return new Promise((resolve, reject) => {
    window[CALLBACK] = () => {
      if (!window.google) return reject(new Error('Google Translate did not load'))
      // Google's own language list is not shown; the app has its own menu.
      const container = document.createElement('div')
      container.hidden = true
      document.body.append(container)
      new window.google.translate.TranslateElement(
        {
          pageLanguage: SOURCE_LANGUAGE,
          includedLanguages: Object.keys(languages).join(),
          autoDisplay: false,
        },
        container,
      )
      resolve()
    }
    const script = document.createElement('script')
    script.src = `https://translate.google.com/translate_a/element.js?cb=${CALLBACK}`
    script.onerror = () => {
      script.remove()
      loading = undefined
      reject(new Error('Google Translate could not be reached'))
    }
    document.head.append(script)
  })
}

/**
 * Has Google translate the page, and everything added to it later. It reads the language from this cookie
 * once, when it starts, so a translated page has to be reloaded to show another language.
 */
export function translatePage(language: Language): Promise<void> {
  document.cookie = `googtrans=/${SOURCE_LANGUAGE}/${language}; path=${import.meta.env.BASE_URL}; SameSite=Lax`
  keepTranslatedTextInSync()
  loading ??= loadTranslator()
  return loading
}
