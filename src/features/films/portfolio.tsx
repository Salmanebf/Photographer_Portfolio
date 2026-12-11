'use client'

import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, ArrowRight } from 'lucide-react'
import Image from 'next/image'
import VideoLoop from '@/shared/media/video-loop'
import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/routing'
import { useScrollReveal } from '@/shared/hooks/use-scroll-effects'
import type { DocumentaryProject } from './types'
import SectionHeading from '@/shared/ui/section-heading'

interface PortfolioProps {
  projects: DocumentaryProject[]
}

/** Filter value meaning "no filter" (can't clash with a category key). */
const ALL = '__all__'

/** Translated category name; unknown keys (older content) are shown as typed. */
function useCategoryLabel() {
  const t = useTranslations('categories')
  return (key: string) => (t.has(key) ? t(key) : key)
}

/** Year · runtime · place · the filmmaker's role (the first credit), skipping empty parts. */
function creditLine(p: DocumentaryProject): string[] {
  return [p.year, p.duration, p.location, p.credits[0]?.role ?? ''].filter(Boolean)
}

function CreditLine({ project, className = '' }: { project: DocumentaryProject; className?: string }) {
  return (
    <p className={`font-mono text-[11px] uppercase tracking-[0.16em] leading-relaxed text-muted-foreground text-pretty ${className}`}>
      {creditLine(project).join('  ·  ')}
    </p>
  )
}

export default function Portfolio({ projects }: PortfolioProps) {
  const t = useTranslations('films')
  const categoryLabel = useCategoryLabel()
  const [activeFilter, setActiveFilter] = useState(ALL)
  // The film on the "now showing" monitor: the last one hovered/focused (never cleared, so the frame is never empty)
  const [activeId, setActiveId] = useState<string | null>(null)
  const { ref: filterRef, isRevealed: filterRevealed } = useScrollReveal(0.2)

  const categories = useMemo(() => {
    const set = new Set<string>([ALL])
    projects.forEach((p) => set.add(p.category))
    return Array.from(set)
  }, [projects])

  const filteredProjects = useMemo(
    () =>
      activeFilter === ALL
        ? projects
        : projects.filter((p) => p.category === activeFilter),
    [projects, activeFilter]
  )

  if (projects.length === 0) {
    return null
  }

  const shown = filteredProjects.find((p) => p.id === activeId) ?? filteredProjects[0]
  const shownIndex = filteredProjects.indexOf(shown)

  return (
    <section id="portfolio" className="py-24 sm:py-36 relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <SectionHeading
          label={t('label')}
          title={t('title')}
          description={t('description')}
          align="left"
        />

        {categories.length > 2 && (
          <div
            ref={filterRef}
            className={`flex flex-wrap gap-x-6 gap-y-3 mb-14 blur-in ${
              filterRevealed ? 'revealed' : ''
            }`}
            role="tablist"
            aria-label={t('filterAria')}
          >
            {categories.map((cat) => (
              <button
                key={cat}
                role="tab"
                aria-selected={activeFilter === cat}
                onClick={() => setActiveFilter(cat)}
                className={`font-mono text-[11px] uppercase tracking-[0.16em] font-medium pb-1.5 transition-all duration-400 border-b ${
                  activeFilter === cat
                    ? 'text-gold border-gold'
                    : 'text-muted-foreground hover:text-foreground border-transparent'
                }`}
              >
                {cat === ALL ? t('all') : categoryLabel(cat)}
              </button>
            ))}
          </div>
        )}

        {/* Desktop: the film index + a "now showing" monitor in the wide cinema frame */}
        <div className="hidden lg:grid lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] gap-14 items-start">
          <div>
            <AnimatePresence mode="wait">
              <motion.div
                key={activeFilter}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
              >
                {filteredProjects.map((project, i) => (
                  <ProjectRow
                    key={project.id}
                    project={project}
                    index={i}
                    active={project.id === shown?.id}
                    onActivate={setActiveId}
                  />
                ))}
              </motion.div>
            </AnimatePresence>
          </div>

          {shown && (
            <div className="sticky top-28">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-gold">
                    {t('nowShowing')}
                  </span>
                </div>
                <span className="font-mono text-[11px] tracking-[0.16em] text-muted-foreground tabular-nums">
                  {String(shownIndex + 1).padStart(2, '0')} / {String(filteredProjects.length).padStart(2, '0')}
                </span>
              </div>

              <div className="relative aspect-[2.39/1] overflow-hidden bg-black border border-border/40">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={shown.id}
                    initial={{ opacity: 0, scale: 1.06, clipPath: 'inset(0 100% 0 0)' }}
                    animate={{ opacity: 1, scale: 1, clipPath: 'inset(0 0% 0 0)' }}
                    exit={{ opacity: 0, scale: 1.02, clipPath: 'inset(0 0 0 100%)' }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={shown.image}
                      alt={shown.title}
                      fill
                      sizes="(min-width: 1280px) 640px, 50vw"
                      className="object-cover"
                    />
                    <VideoLoop
                      src={shown.preview}
                      poster={shown.image}
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                  </motion.div>
                </AnimatePresence>
                <div className="absolute -bottom-3 -end-3 w-full h-full border border-gold/10 -z-10 pointer-events-none" />
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={shown.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4, delay: 0.1 }}
                  className="mt-6"
                >
                  {shown.subtitle && (
                    <p className="text-muted-foreground leading-relaxed max-w-xl">{shown.subtitle}</p>
                  )}
                  <Link
                    href={`/work/${shown.slug}`}
                    className="font-mono group inline-flex items-center gap-2 mt-5 text-[11px] uppercase tracking-[0.16em] text-gold hover:underline underline-offset-4"
                  >
                    {t('watchFilm')}
                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform rtl:rotate-180" />
                  </Link>
                </motion.div>
              </AnimatePresence>
            </div>
          )}
        </div>

        {/* Phones and tablets: each film in the wide frame; its clip plays silently while on screen */}
        <div className="lg:hidden grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-12">
          {filteredProjects.map((project, i) => (
            <MobileProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

function ProjectRow({
  project,
  index,
  active,
  onActivate,
}: {
  project: DocumentaryProject
  index: number
  active: boolean
  onActivate: (id: string) => void
}) {
  const { ref, isRevealed } = useScrollReveal(0.05)
  const num = String(index + 1).padStart(2, '0')

  return (
    <div
      ref={ref}
      className={`slide-left ${isRevealed ? 'revealed' : ''}`}
      style={{ transitionDelay: `${index * 80}ms` }}
    >
      <Link
        href={`/work/${project.slug}`}
        onMouseEnter={() => onActivate(project.id)}
        onFocus={() => onActivate(project.id)}
        className={`group block py-7 border-b transition-all duration-500 hover:translate-x-1.5 rtl:hover:-translate-x-1.5 ${
          active ? 'border-gold/30' : 'border-border/40'
        }`}
      >
        <div className="flex items-start justify-between gap-8">
          <div className="flex items-start gap-6 flex-1 min-w-0">
            <span className="font-mono text-gold text-[11px] tracking-[0.16em] font-medium mt-3 shrink-0 tabular-nums">
              {num}
            </span>

            <div className="flex-1 min-w-0">
              <h3
                className={`font-title text-[2.5rem] transition-colors duration-400 truncate ${
                  active ? 'text-gold' : 'text-foreground group-hover:text-gold'
                }`}
              >
                {project.title}
              </h3>
              <CreditLine project={project} className="mt-2" />
            </div>
          </div>

          <ArrowUpRight
            size={22}
            className={`shrink-0 mt-3 transition-all duration-300 rtl:-scale-x-100 ${
              active ? 'text-gold' : 'text-muted-foreground/30 group-hover:text-gold'
            }`}
          />
        </div>
      </Link>
    </div>
  )
}

function MobileProjectCard({
  project,
  index,
}: {
  project: DocumentaryProject
  index: number
}) {
  const { ref, isRevealed } = useScrollReveal(0.1)
  const categoryLabel = useCategoryLabel()
  const num = String(index + 1).padStart(2, '0')

  return (
    <div
      ref={ref}
      className={`scale-fade ${isRevealed ? 'revealed' : ''}`}
      style={{ transitionDelay: `${index * 80}ms` }}
    >
      <Link href={`/work/${project.slug}`} className="group block">
        <div className="aspect-[2.39/1] overflow-hidden relative mb-4 bg-black">
          <Image
            src={project.image}
            alt={project.title}
            fill
            sizes="(max-width: 640px) 100vw, 50vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <VideoLoop
            src={project.preview}
            className="absolute inset-0 w-full h-full object-cover"
          />
        </div>
        <div className="flex items-center gap-3 mb-1">
          <span className="font-mono text-gold text-[11px] tracking-[0.16em] font-medium tabular-nums">{num}</span>
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
            {categoryLabel(project.category)}
          </span>
        </div>
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-title text-[2rem] text-foreground group-hover:text-gold transition-colors">
            {project.title}
          </h3>
          <ArrowUpRight
            size={18}
            className="text-gold shrink-0 mt-3 rtl:-scale-x-100"
          />
        </div>
        {project.subtitle && (
          <p className="text-sm text-muted-foreground leading-relaxed mt-1">{project.subtitle}</p>
        )}
        <CreditLine project={project} className="mt-3" />
      </Link>
    </div>
  )
}
