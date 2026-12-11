import type { Service } from '../types'

/**
 * Placeholder formats (English); French in `fr.ts` (same order). Prices are left empty on purpose:
 * the real "from" prices come from the filmmaker (an empty price is simply not shown).
 */
export const services: Service[] = [
  {
    key: 'company',
    title: 'Company story',
    description:
      'A documentary about the people behind your work — a founder, a craft, a mission — made to be watched, not skipped.',
    audience: 'Companies, brands and organisations',
    length: '3–10 minutes, plus short cuts for social media',
    includes: ['Research and story development', '1–3 days of filming', 'Edit, colour grade and sound mix', 'The film and three short versions'],
    priceFrom: '',
    exampleProject: 'urban-roots',
  },
  {
    key: 'artist',
    title: 'Artist portrait',
    description: 'A film portrait of an artist and their work, told in their own words, in the place where the work is made.',
    audience: 'Artists, galleries and collectors',
    length: '5–20 minutes',
    includes: ['Conversations recorded in the studio', 'The work filmed in progress', 'Edit, colour grade and sound mix', 'A version for exhibitions and one for online'],
    priceFrom: '',
    exampleProject: 'the-last-craftsman',
  },
  {
    key: 'family',
    title: 'Family story',
    description:
      'A private film about a life, a house or a family history, for the people who will want to remember it. Never published unless you choose.',
    audience: 'Families and private individuals',
    length: '10–30 minutes',
    includes: ['Interviews with the family', 'Old photos and home movies brought in', 'A private screening link and the files to keep', 'Shown on this site only with your consent'],
    priceFrom: '',
  },
]
