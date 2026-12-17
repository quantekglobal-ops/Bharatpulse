import { isKnownIcon } from '@/constants/categoryIcons'

/** A category icon code: one the main app can show, typed as Material Icons names it, e.g. "LocalGasStation". */
export function validateIconCode(value: string): string | undefined {
  const code = value.trim()
  if (!code) return 'Enter the icon code, or pick one from the list.'
  if (!isKnownIcon(code)) return `"${code}" is not an icon the app can show. Pick one from the list; codes are case sensitive.`
  return undefined
}
