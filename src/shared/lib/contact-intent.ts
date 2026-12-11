/**
 * Lets any section send the visitor to the contact form with a format already chosen
 * (e.g. "Start with this format" under a format), without features importing each other.
 */
export const FORMAT_KEYS = ['company', 'artist', 'family', 'other'] as const
export type FormatKey = (typeof FORMAT_KEYS)[number]

export function isFormatKey(value: unknown): value is FormatKey {
  return typeof value === 'string' && (FORMAT_KEYS as readonly string[]).includes(value)
}

const EVENT = 'contact:format'

/** Pre-select a format in the contact form and scroll to it. */
export function requestContact(format: FormatKey): void {
  window.dispatchEvent(new CustomEvent<FormatKey>(EVENT, { detail: format }))
  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
}

/** Listen for format requests; returns the function that stops listening. */
export function onContactRequest(listener: (format: FormatKey) => void): () => void {
  const handler = (e: Event) => {
    const format = (e as CustomEvent<unknown>).detail
    if (isFormatKey(format)) listener(format)
  }
  window.addEventListener(EVENT, handler)
  return () => window.removeEventListener(EVENT, handler)
}
