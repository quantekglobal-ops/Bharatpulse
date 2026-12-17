import { MAX_PASSWORD_LENGTH, MIN_NEW_PASSWORD_LENGTH } from '@/constants/app'
import { MAX_LENGTH, MAX_PRICE } from '@/constants/validation'
import { SLUG_PATTERN } from './slugify'

/** Each returns a message for the field, or undefined when the value is fine. */

export function validateName(value: string, noun: string): string | undefined {
  const name = value.trim()
  if (!name) return `Enter the ${noun} name.`
  if (name.length > MAX_LENGTH.name) return `Keep the name to ${MAX_LENGTH.name} characters.`
  return undefined
}

export function validateSlug(value: string): string | undefined {
  const slug = value.trim()
  if (!slug) return 'Enter a slug.'
  if (slug.length > MAX_LENGTH.slug) return `Keep the slug to ${MAX_LENGTH.slug} characters.`
  if (!SLUG_PATTERN.test(slug)) return 'Use lower case letters, digits and single dashes, like "gold-silver".'
  return undefined
}

export function validateDescription(value: string): string | undefined {
  if (value.trim().length > MAX_LENGTH.description) return `Keep the description to ${MAX_LENGTH.description} characters.`
  return undefined
}

export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function validateEmail(value: string): string | undefined {
  const email = value.trim()
  if (!email) return 'Enter the email address.'
  if (email.length > MAX_LENGTH.email || !EMAIL_PATTERN.test(email)) return 'Enter a valid email address, like name@example.com.'
  return undefined
}

/** A 10-digit Indian mobile number, starting 6 to 9. Spaces and dashes are allowed and dropped. The API asks the same. */
export function validatePhone(value: string): string | undefined {
  const mobile = value.trim().replace(/[\s-]/g, '')
  if (!mobile) return 'Enter the mobile number.'
  if (!/^[6-9]\d{9}$/.test(mobile)) return 'Enter a 10-digit mobile number, like 9876543210.'
  return undefined
}

/** A password an admin sets for a user. Optional when `required` is false (editing): empty keeps the current one. */
export function validateNewPassword(value: string, required: boolean): string | undefined {
  if (!value) return required ? 'Enter a password.' : undefined
  if (value.length < MIN_NEW_PASSWORD_LENGTH) return `Use at least ${MIN_NEW_PASSWORD_LENGTH} characters.`
  if (new TextEncoder().encode(value).length > MAX_PASSWORD_LENGTH) return `Keep the password to ${MAX_PASSWORD_LENGTH} characters.`
  return undefined
}

/** A price as typed: a number from 0, with up to two decimals. */
export function validatePrice(value: string): string | undefined {
  const text = value.trim()
  if (!text) return 'Enter the price.'
  if (!/^\d+(\.\d{1,2})?$/.test(text)) return 'Enter a number with up to two decimals, like 105.50.'
  if (Number(text) > MAX_PRICE) return 'This price is too high. Check for extra zeros.'
  return undefined
}

/** A YYYY-MM-DD day, today or earlier. */
export function validateDay(value: string, today: string): string | undefined {
  if (!value) return 'Choose the date.'
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value) || Number.isNaN(Date.parse(value))) return 'Choose a valid date.'
  if (value > today) return 'Choose today or an earlier date.'
  return undefined
}

/** Optional. A web address starting with http:// or https://. */
export function validateUrl(value: string): string | undefined {
  const text = value.trim()
  if (!text) return undefined
  if (text.length > MAX_LENGTH.url) return `Keep the link to ${MAX_LENGTH.url} characters.`
  try {
    const url = new URL(text)
    if (url.protocol === 'http:' || url.protocol === 'https:') return undefined
  } catch {
    // Not a web address; the message below says so.
  }
  return 'Enter the full link, starting with https://.'
}

/** Required text with a length limit, e.g. a headline. */
export function validateText(value: string, what: string, max: number): string | undefined {
  const text = value.trim()
  if (!text) return `Enter the ${what}.`
  if (text.length > max) return `Keep the ${what} to ${max} characters.`
  return undefined
}
