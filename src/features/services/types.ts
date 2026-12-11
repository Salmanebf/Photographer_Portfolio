import type { FormatKey } from '@/shared/lib/contact-intent'

/** A format of film the filmmaker offers (shown under "Commission a film"). */
export type Service = {
  /** The contact-form choice "Start with this format" pre-selects */
  key: FormatKey
  title: string
  /** What the film is, in a sentence or two */
  description: string
  /** Who it is for */
  audience: string
  /** Typical length, e.g. "3–10 minutes" */
  length: string
  /** What the client gets */
  includes: string[]
  /** Starting price as written, e.g. "From €6,000". Empty = no price shown. */
  priceFrom: string
  /** Slug of a film that shows this format (optional) */
  exampleProject?: string
}
