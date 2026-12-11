'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import Image from 'next/image'
import { ArrowDown } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { useScrollReveal } from '@/shared/hooks/use-scroll-effects'
import SectionHeading from '@/shared/ui/section-heading'
import type { SiteSettings } from '@/shared/content/types'

interface AboutProps {
  settings: SiteSettings
}

export default function About({ settings }: AboutProps) {
  const t = useTranslations('about')
  const marquee = (t.raw('marqueeWords') as string[]).join(' \u00a0 ') + ' \u00a0 '
  const sectionRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })
  const imgParallax = useTransform(scrollYProgress, [0, 1], ['-6%', '6%'])
  const imgScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.08, 1, 1.04])

  const { ref: quoteRef, isRevealed: quoteRevealed } = useScrollReveal(0.2)
  const { ref: contentRef, isRevealed: contentRevealed } = useScrollReveal(0.1)

  const { about } = settings

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-24 sm:py-36 relative overflow-hidden"
    >
      <div className="absolute top-1/2 -translate-y-1/2 inset-x-0 overflow-hidden pointer-events-none opacity-[0.018]">
        <div className="animate-marquee whitespace-nowrap">
          <span className="text-[15vw] font-title uppercase">{marquee}</span>
          <span className="text-[15vw] font-title uppercase">{marquee}</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-10 relative">
        <div
          ref={quoteRef}
          className={`mb-20 sm:mb-28 max-w-4xl scale-fade ${quoteRevealed ? 'revealed' : ''}`}
        >
          <div
            className="text-gold text-7xl sm:text-8xl font-serif leading-none mb-4 opacity-30 select-none"
            aria-hidden="true"
          >
            &ldquo;
          </div>
          <p className="font-title text-[2rem] sm:text-4xl md:text-5xl text-foreground leading-[1.15]">
            {about.quote.first}
            <span className="title-accent">{about.quote.accent}</span>
          </p>
        </div>

        <SectionHeading label={t('label')} title={t('title')} align="left" />

        <div className="grid grid-cols-1 lg:grid-cols-[420px_1fr] gap-12 lg:gap-20 items-start">
          <motion.div style={{ y: imgParallax }} className="relative">
            <motion.div
              style={{ scale: imgScale }}
              className="relative overflow-hidden aspect-[3/4]"
            >
              <Image
                src={about.image}
                alt={t('imageAlt', { name: settings.brand.name })}
                fill
                sizes="(max-width: 1024px) 100vw, 420px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/50 via-transparent to-transparent" />
            </motion.div>
            <div className="absolute -bottom-3 -end-3 w-full h-full border border-gold/15 -z-10" />
          </motion.div>

          <div
            ref={contentRef}
            className={`slide-right ${contentRevealed ? 'revealed' : ''} space-y-6 pt-2`}
          >
            {about.paragraphs.map((p, i) => (
              <p
                key={i}
                className={
                  i === 0
                    ? 'text-lg text-foreground leading-relaxed'
                    : 'text-muted-foreground leading-relaxed'
                }
              >
                {p}
              </p>
            ))}

            {about.tools.length > 0 && (
              <div className="pt-6 border-t border-border/40">
                <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-gold font-medium mb-3">
                  {t('approach')}
                </h3>
                <p className="text-muted-foreground leading-relaxed">{about.tools.join(' · ')}</p>
              </div>
            )}

            <a
              href="#portfolio"
              className="font-mono inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-gold hover:underline underline-offset-4"
            >
              {t('seeFilms')}
              <ArrowDown size={14} />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
