import { renderToStaticMarkup } from 'react-dom/server'
import { NextIntlClientProvider } from 'next-intl'
import { describe, expect, it, vi } from 'vitest'
import en from '@/messages/en.json'
import Services from './services'
import type { Service } from './types'
import Timeline from '@/features/timeline/timeline'
import AwardsMarquee from '@/features/awards/awards-marquee'

// The language-aware Link needs the Next router, which does not exist in this plain render test
vi.mock('@/i18n/routing', () => ({
  Link: ({ href, children, ...rest }: { href: string; children: React.ReactNode }) => (
    <a href={href} {...rest}>
      {children}
    </a>
  ),
}))

const render = (node: React.ReactNode) =>
  renderToStaticMarkup(
    <NextIntlClientProvider locale="en" messages={en} timeZone="UTC">
      {node}
    </NextIntlClientProvider>
  )

const svc = (over: Partial<Service> = {}): Service => ({
  key: 'artist',
  title: 'Svc A',
  description: 'Does A',
  audience: 'Painters',
  length: '5 min',
  includes: ['Item one'],
  priceFrom: '',
  ...over,
})
const steps = (n: number) => Array.from({ length: n }, (_, i) => ({ title: `Step ${i + 1}`, description: `Does ${i + 1}` }))

describe('Formats section', () => {
  it('shows each format with who it is for, its length and what you get', () => {
    const html = render(<Services services={[svc()]} />)
    for (const s of ['Svc A', 'Does A', 'Painters', '5 min', 'Item one', 'Start with this format']) expect(html).toContain(s)
  })
  it('shows a price only when one is written, and an example film only when its title is known', () => {
    expect(render(<Services services={[svc()]} />)).not.toContain('>Price<')
    expect(render(<Services services={[svc({ priceFrom: 'From €9' })]} />)).toContain('From €9')
    const withFilm = render(<Services services={[svc({ exampleProject: 'f' })]} filmTitles={{ f: 'Film F' }} />)
    expect(withFilm).toContain('See an example: Film F')
    expect(withFilm).toContain('/work/f')
    expect(render(<Services services={[svc({ exampleProject: 'gone' })]} />)).not.toContain('See an example')
  })
  it('renders nothing when there are no formats', () => {
    expect(render(<Services services={[]} />)).toBe('')
  })
})

describe('Timeline section', () => {
  it('shows every step the editor wrote, in order, with a link to the full page', () => {
    const html = render(<Timeline steps={steps(5)} />)
    for (let i = 1; i <= 5; i++) expect(html).toContain(`Step ${i}`)
    expect(html.indexOf('Step 1')).toBeLessThan(html.indexOf('Step 5'))
    expect(html).toContain('/timeline')
  })
  it('renders nothing (heading included) when there are no steps', () => {
    expect(render(<Timeline steps={[]} />)).toBe('')
  })
  it('the full page variant has no section heading and links to contact', () => {
    const html = render(<Timeline steps={steps(2)} variant="full" />)
    expect(html).not.toContain('From a first conversation')
    expect(html).toContain('#contact')
  })
  it('shows the reply time and the questions clients ask, only when there are some', () => {
    const html = render(<Timeline steps={steps(2)} replyTime="Within 2 days" faq={[{ question: 'Q one?', answer: 'A one.' }]} />)
    for (const s of ['Within 2 days', 'Q one?', 'A one.', 'Questions clients ask']) expect(html).toContain(s)
    const bare = render(<Timeline steps={steps(2)} />)
    expect(bare).not.toContain('Reply time')
    expect(bare).not.toContain('Questions clients ask')
  })
})

describe('awards band', () => {
  it('shows the editor\'s awards (repeated for the endless scroll)', () => {
    const html = render(<AwardsMarquee items={['Prize A', 'Prize B']} />)
    expect(html.match(/Prize A/g)).toHaveLength(2)
  })
  it('renders nothing when the list is empty', () => {
    expect(render(<AwardsMarquee items={[]} />)).toBe('')
  })
})
