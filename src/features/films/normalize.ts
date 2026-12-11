import type { Locale } from '@/i18n/config'
import { pickLocale } from '@/lib/cms/localize'
import { imageUrl } from '@/lib/cms/client'
import type { CommissionStory, DocumentaryProject } from './types'

/** A CMS commission block → the story in one language; undefined when nothing is written. */
function normalizeCommission(c: any, text: (v: unknown) => string): CommissionStory | undefined {
  if (!c || typeof c !== 'object') return undefined
  const story = {
    client: typeof c.client === 'string' && c.client.trim() ? c.client.trim() : undefined,
    brief: text(c.brief).trim(),
    approach: text(c.approach).trim(),
    result: text(c.result).trim(),
  }
  return story.brief || story.approach || story.result ? story : undefined
}


/** A CMS film document → a film in one language (English where a translation is missing). */
export function normalizeSanityProject(p: any, locale: Locale): DocumentaryProject {
  const text = (v: unknown) => pickLocale(v, locale) ?? ''
  return {
    id: p._id ?? p.slug,
    slug: p.slug,
    title: text(p.title),
    subtitle: text(p.subtitle),
    category: p.category ?? 'other',
    image: typeof p.image === 'string' ? p.image : imageUrl(p.image) ?? '',
    year: p.year ?? '',
    duration: p.duration ?? '',
    location: text(p.location),
    shortDescription: text(p.shortDescription),
    fullDescription: text(p.fullDescription),
    awards: Array.isArray(p.awards) ? p.awards.filter(Boolean) : [],
    credits: Array.isArray(p.credits)
      ? p.credits.map((c: any) => ({ role: text(c.role), name: c.name ?? '' }))
      : [],
    gallery: Array.isArray(p.gallery)
      ? p.gallery.map((g: any) => (typeof g === 'string' ? g : imageUrl(g) ?? ''))
      : [],
    tags: Array.isArray(p.tags) ? p.tags : [],
    video: p.video || undefined,
    preview: p.preview || undefined,
    previewShape: ['landscape', 'portrait', 'square'].includes(p.previewShape) ? p.previewShape : undefined,
    featured: Boolean(p.featured),
    commission: normalizeCommission(p.commission, text),
  }
}
