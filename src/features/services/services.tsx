'use client'

import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/routing'
import { useScrollReveal } from '@/shared/hooks/use-scroll-effects'
import { requestContact } from '@/shared/lib/contact-intent'
import SectionHeading from '@/shared/ui/section-heading'
import type { Service } from './types'

interface ServicesProps {
  services: Service[]
  /** Film titles by slug, to name each format's example film (the page passes them in) */
  filmTitles?: Record<string, string>
}

/** "Commission a film": the formats on offer, each with who it is for, length, what you get and an optional price. */
export default function Services({ services, filmTitles = {} }: ServicesProps) {
  const t = useTranslations('services')
  const { ref, isRevealed } = useScrollReveal(0.1)
  if (services.length === 0) return null

  return (
    <section id="services" className="pt-24 sm:pt-32 pb-12 relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <SectionHeading label={t('label')} title={t('title')} description={t('description')} align="left" />

        <div
          ref={ref}
          className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 stagger-children ${
            isRevealed ? 'revealed' : ''
          }`}
        >
          {services.map((format, i) => {
            const example = format.exampleProject ? filmTitles[format.exampleProject] : undefined
            return (
              <article key={`${format.key}-${i}`} className="group border border-border/70 p-7 sm:p-9 flex flex-col">
                <span className="font-mono text-[11px] tracking-[0.16em] text-gold tabular-nums">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="font-title text-[2.5rem] text-foreground mt-4 mb-4">{format.title}</h3>
                <p className="text-foreground/85 leading-relaxed mb-8">{format.description}</p>

                <dl className="space-y-5 text-sm mb-8">
                  {format.audience && (
                    <div>
                      <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground mb-1">{t('for')}</dt>
                      <dd className="text-foreground">{format.audience}</dd>
                    </div>
                  )}
                  {format.length && (
                    <div>
                      <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground mb-1">{t('length')}</dt>
                      <dd className="text-foreground">{format.length}</dd>
                    </div>
                  )}
                  {format.includes.length > 0 && (
                    <div>
                      <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground mb-1">{t('includes')}</dt>
                      <dd>
                        <ul className="space-y-1.5 text-foreground">
                          {format.includes.map((item) => (
                            <li key={item} className="flex gap-2.5">
                              <span className="mt-[0.6em] size-1 shrink-0 rounded-full bg-gold" aria-hidden="true" />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </dd>
                    </div>
                  )}
                  {format.priceFrom && (
                    <div>
                      <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground mb-1">{t('from')}</dt>
                      <dd className="font-title text-3xl text-foreground">{format.priceFrom}</dd>
                    </div>
                  )}
                </dl>

                <div className="mt-auto space-y-4">
                  {example && format.exampleProject && (
                    <Link
                      href={`/work/${format.exampleProject}`}
                      className="font-mono inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-gold hover:underline underline-offset-4"
                    >
                      {t('example', { title: example })}
                      <ArrowUpRight size={14} className="rtl:-scale-x-100" />
                    </Link>
                  )}
                  <button
                    type="button"
                    onClick={() => requestContact(format.key)}
                    className="font-mono group/btn flex w-full items-center justify-center gap-2 px-6 py-4 bg-foreground text-background text-[11px] uppercase tracking-[0.16em] font-medium hover:bg-gold transition-colors duration-300"
                  >
                    {t('start')}
                    <ArrowRight size={14} className="group-hover/btn:translate-x-1 transition-transform rtl:rotate-180" />
                  </button>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
