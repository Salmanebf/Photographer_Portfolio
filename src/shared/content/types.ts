/** Everything the page needs about the site, already in one language. */
export type SiteSettings = {
  brand: {
    name: string
    discipline: string
    color: string
    logoMark: string
    logoImage: string
  }
  seo: {
    title: string
    description: string
    keywords: string[]
    /** Image shown when the site is shared on social networks */
    ogImage: string
  }
  hero: {
    /** The big stacked headline (one word per line). */
    headline: string
    tagline: string
    /** Optional dimmed background picture; empty = the default dark background */
    image: string
  }
  about: {
    quote: { first: string; accent: string }
    image: string
    paragraphs: string[]
    /** How he films (approach, kit) — shown as a short list */
    tools: string[]
  }
  /** Scrolling band of awards / press mentions. Empty = the band is hidden. */
  recognitions: string[]
  /** Timeline steps (how a commission comes together) */
  process: { title: string; description: string }[]
  /** Questions clients ask, shown under "How a commission works" and on the process page. Empty = hidden. */
  faq: { question: string; answer: string }[]
  contact: {
    email: string
    location: string
    responseTime: string
    studioHours: string
    isAvailable: boolean
    availabilityYear: number
    socials: { instagram: string; vimeo: string; letterboxd: string; twitter: string }
  }
  footer: {
    tagline: string
  }
}
