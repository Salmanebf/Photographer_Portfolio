'use client'

import { useScrollReveal } from '@/shared/hooks/use-scroll-effects'
import { useTranslations } from 'next-intl'
import SectionHeading from '@/shared/ui/section-heading'
import type { Testimonial } from './types'

interface TestimonialsProps {
  testimonials: Testimonial[]
}

/** What clients say — real quotes only, all visible (no carousel). Hidden while there are none. */
export default function Testimonials({ testimonials }: TestimonialsProps) {
  const t = useTranslations('testimonials')
  const { ref, isRevealed } = useScrollReveal(0.1)
  if (testimonials.length === 0) return null
  const marquee = (t.raw('marqueeWords') as string[]).join('   ') + '   '
  const single = testimonials.length === 1

  return (
    <section id="testimonials" className="py-24 sm:py-36 relative overflow-hidden">
      <div className="absolute inset-0 flex items-center overflow-hidden pointer-events-none opacity-[0.012]" aria-hidden="true">
        <div className="animate-marquee whitespace-nowrap">
          <span className="text-[18vw] font-title italic">{marquee}</span>
          <span className="text-[18vw] font-title italic">{marquee}</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-10 relative">
        <SectionHeading label={t('label')} title={t('title')} align="left" />

        <div
          ref={ref}
          className={`grid grid-cols-1 ${single ? '' : 'lg:grid-cols-2'} gap-x-16 gap-y-16 stagger-children ${
            isRevealed ? 'revealed' : ''
          }`}
        >
          {testimonials.map((item) => (
            <figure key={item.id} className={`border-t border-border/40 pt-10 ${single ? 'max-w-4xl' : ''}`}>
              <blockquote
                className={`font-title italic text-foreground leading-[1.2] mb-8 ${
                  single ? 'text-[2rem] sm:text-4xl md:text-[2.75rem]' : 'text-[2rem] sm:text-[2.25rem]'
                }`}
              >
                <span className="text-gold" aria-hidden="true">&ldquo;</span>
                {item.content}
                <span className="text-gold" aria-hidden="true">&rdquo;</span>
              </blockquote>
              <figcaption className="flex items-center gap-4">
                <div className="w-8 h-px bg-gold shrink-0" />
                <div>
                  <div className="font-medium text-foreground">{item.name}</div>
                  <div className="text-sm text-muted-foreground mt-0.5">
                    {[item.role, item.project].filter(Boolean).join(' · ')}
                  </div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
