import { describe, expect, it } from 'vitest'
import { services } from './content/en'
import { staticServices } from './content'
import { getServices } from './data'
import { normalizeSanityService } from './normalize'

describe('services', () => {
  it('are translated one-to-one in French', () => {
    const en = staticServices('en')
    const fr = staticServices('fr')
    expect(fr).toHaveLength(en.length)
    fr.forEach((s, i) => {
      expect(s.title).not.toBe(en[i].title)
      expect(s.description).toBeTruthy()
    })
  })
  it('come from the placeholders when no CMS is configured', async () => {
    expect(await getServices('en')).toEqual(services)
    expect((await getServices('fr')).length).toBe(services.length)
  })
  it('read a CMS document in the requested language with English fallback', () => {
    expect(
      normalizeSanityService(
        {
          formatKey: 'artist',
          title: { en: 'T', fr: 'Titre' },
          description: { en: 'D' },
          audience: { en: 'Artists', fr: 'Artistes' },
          length: { en: '5–20 min' },
          includes: [{ en: 'Filming', fr: 'Tournage' }, { en: 'Edit' }],
          priceFrom: { en: 'From €5,000', fr: 'À partir de 5 000 €' },
          exampleProject: 'a-film',
        },
        'fr'
      )
    ).toEqual({
      key: 'artist',
      title: 'Titre',
      description: 'D',
      audience: 'Artistes',
      length: '5–20 min',
      includes: ['Tournage', 'Edit'],
      priceFrom: 'À partir de 5 000 €',
      exampleProject: 'a-film',
    })
  })
  it('a CMS format with only a title and description still works (no price shown, chosen as "other")', () => {
    expect(normalizeSanityService({ formatKey: 'nonsense', title: { en: 'T' }, description: { en: 'D' } }, 'en')).toEqual({
      key: 'other',
      title: 'T',
      description: 'D',
      audience: '',
      length: '',
      includes: [],
      priceFrom: '',
      exampleProject: undefined,
    })
  })
  it('the placeholders are the three formats, each tied to a contact-form choice, in both languages', () => {
    expect(staticServices('en').map((s) => s.key)).toEqual(['company', 'artist', 'family'])
    for (const s of staticServices('fr')) {
      expect(s.audience && s.length && s.includes.length).toBeTruthy()
    }
    expect(staticServices('fr').map((s) => s.includes.length)).toEqual(staticServices('en').map((s) => s.includes.length))
  })
})
