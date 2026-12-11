import type { Locale } from '@/i18n/config'
import { pickLocale, pickLocaleList } from '@/lib/cms/localize'
import { isFormatKey } from '@/shared/lib/contact-intent'
import type { Service } from './types'

export function normalizeSanityService(s: any, locale: Locale): Service {
  const text = (v: unknown) => (pickLocale(v, locale) ?? '').trim()
  return {
    key: isFormatKey(s.formatKey) ? s.formatKey : 'other',
    title: text(s.title),
    description: text(s.description),
    audience: text(s.audience),
    length: text(s.length),
    includes: pickLocaleList(s.includes, locale),
    priceFrom: text(s.priceFrom),
    exampleProject: typeof s.exampleProject === 'string' && s.exampleProject ? s.exampleProject : undefined,
  }
}
