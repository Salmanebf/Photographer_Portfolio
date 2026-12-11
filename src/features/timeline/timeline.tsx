'use client'

import { ArrowUpRight, Plus } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/routing'
import { useScrollReveal } from '@/shared/hooks/use-scroll-effects'
import SectionHeading from '@/shared/ui/section-heading'

export interface TimelineStep {
  title: string
  description: string
}

export interface FaqItem {
  question: string
  answer: string
}

interface TimelineProps {
  steps: TimelineStep[]
  /** Questions clients ask; empty = not shown */
  faq?: FaqItem[]
  /** e.g. "Within 24 hours"; empty = not shown */
  replyTime?: string
  /** Home page: steps side by side + link to the full page. Process page: steps in full, no heading. */
  variant?: 'summary' | 'full'
}

/**
 * How a commission works, step by step, with the reply time and the questions clients ask. Reads the editable
 * steps and FAQ (CMS) and works with any number of them. The home page shows a summary; /timeline shows it in full.
 */
export default function Timeline({ steps, faq = [], replyTime = '', variant = 'summary' }: TimelineProps) {
  const t = useTranslations('timeline')
  const { ref, isRevealed } = useScrollReveal(0.1)
  if (steps.length === 0) return null
  const full = variant === 'full'

  return (
    <section id="timeline" className={full ? 'pb-24' : 'pt-12 pb-24 sm:pb-32 relative'}>
      <div className={`${full ? 'max-w-5xl' : 'max-w-7xl'} mx-auto px-6 lg:px-10`}>
        {!full && <SectionHeading label={t('label')} title={t('title')} description={t('description')} align="left" />}

        <div ref={ref}>
          {full ? (
            <ol
              aria-label={t('stepsAria')}
              className={`relative ms-3 sm:ms-0 border-s border-border/60 stagger-children ${isRevealed ? 'revealed' : ''}`}
            >
              {steps.map((step, i) => (
                <li key={`${step.title}-${i}`} className="group relative ps-8 sm:ps-12 pb-12 last:pb-0">
                  <span
                    aria-hidden="true"
                    className="absolute -start-[5px] top-2 size-[9px] rounded-full bg-gold/50 ring-4 ring-background group-hover:bg-gold transition-colors duration-500"
                  />
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-gold/80 mb-2">{t('step', { n: i + 1 })}</p>
                  <h3 className="font-title text-[2rem] sm:text-4xl text-foreground mb-3 group-hover:text-gold transition-colors duration-500">
                    {step.title}
                  </h3>
                  {step.description && <p className="text-muted-foreground leading-relaxed max-w-2xl">{step.description}</p>}
                </li>
              ))}
            </ol>
          ) : (
            <ol
              aria-label={t('stepsAria')}
              className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-x-8 gap-y-10 border-t border-border/70 pt-10 stagger-children ${
                isRevealed ? 'revealed' : ''
              }`}
            >
              {steps.map((step, i) => (
                <li key={`${step.title}-${i}`} className="group">
                  <p className="font-mono text-[11px] tracking-[0.16em] text-gold tabular-nums mb-3">
                    {String(i + 1).padStart(2, '0')}
                  </p>
                  <h3 className="font-title text-[2rem] leading-[1.05] text-foreground mb-3">{step.title}</h3>
                  {step.description && <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>}
                </li>
              ))}
            </ol>
          )}
        </div>

        {replyTime && (
          <div className="mt-14 py-6 border-y border-border/70 flex flex-wrap items-baseline gap-x-6 gap-y-2">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-gold">{t('reply')}</span>
            <span className="font-title text-3xl text-foreground">{replyTime}</span>
            <span className="text-sm text-muted-foreground">{t('replyNote')}</span>
          </div>
        )}

        {faq.length > 0 && (
          <div className="mt-14 grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-6 lg:gap-16">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-gold pt-5">{t('faqTitle')}</h3>
            <div className="divide-y divide-border/70 border-y border-border/70">
              {faq.map((item, i) => (
                <details key={`${item.question}-${i}`} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-lg text-foreground [&::-webkit-details-marker]:hidden">
                    {item.question}
                    <Plus
                      size={18}
                      aria-hidden="true"
                      className="mt-1 shrink-0 text-gold transition-transform duration-300 group-open:rotate-45"
                    />
                  </summary>
                  <p className="mt-3 max-w-[65ch] text-muted-foreground leading-relaxed">{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        )}

        <div className="mt-14 flex">
          <Link
            href={full ? '/#contact' : '/timeline'}
            className="font-mono inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-gold hover:underline underline-offset-8"
          >
            {full ? t('cta') : t('more')}
            <ArrowUpRight className="size-4 rtl:-scale-x-100" />
          </Link>
        </div>
      </div>
    </section>
  )
}
