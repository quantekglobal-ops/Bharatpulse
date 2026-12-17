import { seoPages } from '@/constants/seoPages'
import type { SeoPageKey, SeoPlaceholder } from '@/constants/seoPages'

const PLACEHOLDER = /\{([a-zA-Z]+)\}/g

/** The placeholder names in a text, e.g. ["state", "category"]. */
export const placeholdersIn = (text: string) => [...text.matchAll(PLACEHOLDER)].map(([, name]) => name)

/** Placeholders in a text that the page cannot fill, e.g. {city} on a state page. */
export function unknownPlaceholders(text: string, page: SeoPageKey): string[] {
  const allowed: readonly string[] = seoPages[page].placeholders
  return [...new Set(placeholdersIn(text).filter((name) => !allowed.includes(name)))]
}

/** Puts values in place of the placeholders. Ones without a value are left as they are. */
export const fillPlaceholders = (text: string, values: Partial<Record<SeoPlaceholder, string>>) =>
  text.replace(PLACEHOLDER, (whole, name: string) => values[name as SeoPlaceholder] ?? whole)

