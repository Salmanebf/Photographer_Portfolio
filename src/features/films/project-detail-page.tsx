'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import Image from 'next/image'
import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/routing'
import type { DocumentaryProject } from './types'
import { useScrollReveal } from '@/shared/hooks/use-scroll-effects'
import StreamPlayer from '@/shared/media/stream-player'

interface ProjectDetailPageProps {
  project: DocumentaryProject
  /** The film to suggest at the end of the page (null when there is no other film) */
  next: DocumentaryProject | null
}

const EASE = [0.16, 1, 0.3, 1] as const

/** The "screening room": the film first, in the wide cinema frame, then everything a client needs to know about it. */
export default function ProjectDetailPage({ project, next }: ProjectDetailPageProps) {
  const t = useTranslations('films')
  const tc = useTranslations('categories')
  const frameRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: frameRef, offset: ['start start', 'end start'] })
  const frameScale = useTransform(scrollYProgress, [0, 1], [1, 1.08])

  const { ref: storyRef, isRevealed: storyRevealed } = useScrollReveal(0.1)
  const { ref: stillsRef, isRevealed: stillsRevealed } = useScrollReveal(0.05)
  const { ref: sidebarRef, isRevealed: sidebarRevealed } = useScrollReveal(0.1)

  const credits = [project.year, project.duration, project.location, project.credits[0]?.role ?? ''].filter(Boolean)
  const commission = project.commission
  const commissionParts = commission
    ? ([
        ['brief', commission.brief],
        ['approach', commission.approach],
        ['result', commission.result],
      ] as const).filter(([, text]) => text)
    : []
  // The cover is already in the frame above; don't show it again as a still
  const [leadStill, ...otherStills] = project.gallery.filter((src) => src !== project.image)

  return (
    <article className="pt-24 sm:pt-28">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <Link
          href="/#portfolio"
          className="font-mono inline-flex items-center gap-2 mb-6 text-[11px] uppercase tracking-[0.16em] text-muted-foreground hover:text-gold transition-colors duration-300 group"
        >
          <ArrowLeft size={14} className="group-hover:-translate-x-0.5 transition-transform rtl:rotate-180" />
          {t('allFilms')}
        </Link>

        {/* The film, in the wide cinema frame (16:9 on phones, so it stays watchable); the frame opens like a letterbox */}
        <motion.div
          ref={frameRef}
          initial={{ clipPath: 'inset(50% 0 50% 0)' }}
          animate={{ clipPath: 'inset(0% 0 0% 0)' }}
          transition={{ duration: 1.1, delay: 0.1, ease: EASE }}
          className="relative aspect-video sm:aspect-[2.39/1] overflow-hidden bg-black"
        >
          <motion.div style={{ scale: frameScale }} className="absolute inset-0">
            <StreamPlayer url={project.video} poster={project.image} title={project.title} />
          </motion.div>
          {!project.video && (
            <span className="absolute bottom-4 start-4 font-mono text-[11px] uppercase tracking-[0.16em] text-foreground bg-background/70 backdrop-blur-sm px-3 py-1.5">
              {t('trailerSoon')}
            </span>
          )}
        </motion.div>
      </div>

      <div className="max-w-6xl mx-auto px-6 lg:px-10 pb-24 pt-12 sm:pt-16">
        <motion.header
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.7, ease: EASE }}
          className="mb-14 pb-10 border-b border-border/40"
        >
          <span className="font-mono inline-block text-[11px] uppercase tracking-[0.16em] text-gold mb-4">
            {commission ? `${t('commissioned')} · ` : ''}
            {tc.has(project.category) ? tc(project.category) : project.category}
          </span>
          <h1 className="font-title text-5xl sm:text-6xl md:text-7xl mb-5 text-foreground">{project.title}</h1>
          {project.subtitle && (
            <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl leading-relaxed">{project.subtitle}</p>
          )}
          {credits.length > 0 && (
            <p className="font-mono mt-6 text-[11px] uppercase tracking-[0.16em] leading-relaxed text-muted-foreground text-pretty">
              {credits.join('  ·  ')}
            </p>
          )}
        </motion.header>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-14 lg:gap-20">
          <div className="space-y-16 min-w-0">
            <section ref={storyRef} className={`slide-left ${storyRevealed ? 'revealed' : ''}`}>
              <h2 className="font-mono text-[11px] uppercase tracking-[0.16em] text-gold mb-5">{t('synopsis')}</h2>
              <p className="text-foreground text-lg leading-[1.7] whitespace-pre-line max-w-[65ch]">
                {project.fullDescription}
              </p>
            </section>

            {commissionParts.length > 0 && (
              <section className="border-s border-gold/30 ps-6 sm:ps-8 space-y-8">
                <h2 className="font-mono text-[11px] uppercase tracking-[0.16em] text-gold">
                  {t('commissioned')}
                  {commission?.client ? ` · ${t('client')}: ${commission.client}` : ''}
                </h2>
                {commissionParts.map(([key, text]) => (
                  <div key={key}>
                    <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground mb-2">
                      {t(key)}
                    </h3>
                    <p className="text-foreground leading-[1.7] max-w-[65ch] whitespace-pre-line">{text}</p>
                  </div>
                ))}
              </section>
            )}

            {leadStill && (
              <section ref={stillsRef} className={`scale-fade ${stillsRevealed ? 'revealed' : ''}`}>
                <h2 className="font-mono text-[11px] uppercase tracking-[0.16em] text-gold mb-5">{t('gallery')}</h2>
                <div className="space-y-3">
                  <Still src={leadStill} alt={t('galleryImageAlt', { title: project.title, n: 1 })} wide />
                  {otherStills.length > 0 && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {otherStills.map((img, i) => (
                        <Still key={i} src={img} alt={t('galleryImageAlt', { title: project.title, n: i + 2 })} />
                      ))}
                    </div>
                  )}
                </div>
              </section>
            )}
          </div>

          <aside ref={sidebarRef} className={`slide-right ${sidebarRevealed ? 'revealed' : ''} space-y-10`}>
            {project.credits.length > 0 && (
              <div>
                <h2 className="font-mono text-[11px] uppercase tracking-[0.16em] text-gold mb-5">{t('credits')}</h2>
                <dl className="space-y-4">
                  {project.credits.map((credit, i) => (
                    <div key={`${credit.role}-${i}`}>
                      <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                        {credit.role}
                      </dt>
                      <dd className="text-foreground mt-0.5">{credit.name}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}

            {project.awards.length > 0 && (
              <div>
                <h2 className="font-mono text-[11px] uppercase tracking-[0.16em] text-gold mb-5">{t('awards')}</h2>
                <ul className="space-y-3">
                  {project.awards.map((award, i) => (
                    <li key={i} className="text-sm text-foreground leading-snug">
                      {award}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {project.tags.length > 0 && (
              <div>
                <h2 className="font-mono text-[11px] uppercase tracking-[0.16em] text-gold mb-4">{t('topics')}</h2>
                <p className="text-sm text-muted-foreground leading-relaxed">{project.tags.join(', ')}</p>
              </div>
            )}

            <Link
              href="/#contact"
              className="font-mono group flex items-center justify-center gap-2 w-full px-6 py-4 bg-foreground text-background font-medium text-[11px] uppercase tracking-[0.16em] hover:bg-gold transition-all duration-300"
            >
              {t('commissionLike')}
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform rtl:rotate-180" />
            </Link>
          </aside>
        </div>
      </div>

      {next && (
        <Link
          href={`/work/${next.slug}`}
          className="group block border-t border-border/40"
          aria-label={`${t('nextFilm')}: ${next.title}`}
        >
          <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16 sm:py-24 grid grid-cols-1 md:grid-cols-[1fr_1.2fr] gap-8 md:gap-14 items-center">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-gold">{t('nextFilm')}</span>
              <div className="font-title text-5xl sm:text-6xl text-foreground group-hover:text-gold transition-colors duration-500 mt-4">
                {next.title}
              </div>
              {next.subtitle && <p className="text-muted-foreground mt-4 max-w-md leading-relaxed">{next.subtitle}</p>}
              <ArrowUpRight
                size={28}
                className="mt-6 text-gold group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform duration-300 rtl:-scale-x-100"
              />
            </div>
            <div className="relative aspect-[2.39/1] overflow-hidden bg-black">
              <Image
                src={next.image}
                alt=""
                fill
                sizes="(min-width: 768px) 55vw, 100vw"
                className="object-cover transition-transform duration-1000 group-hover:scale-105"
              />
            </div>
          </div>
        </Link>
      )}
    </article>
  )
}

function Still({ src, alt, wide = false }: { src: string; alt: string; wide?: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={`${wide ? 'aspect-[2.39/1]' : 'aspect-video'} overflow-hidden group relative bg-black`}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes={wide ? '(min-width: 1024px) 800px, 100vw' : '(max-width: 640px) 100vw, 400px'}
        className="object-cover transition-transform duration-700 group-hover:scale-105"
      />
    </motion.div>
  )
}
