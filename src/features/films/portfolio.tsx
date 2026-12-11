'use client'

import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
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

export default function Portfolio({ projects }: PortfolioProps) {
  const t = useTranslations('films')
  const categoryLabel = useCategoryLabel()
  const [activeFilter, setActiveFilter] = useState(ALL)
  const [hoveredId, setHoveredId] = useState<string | null>(null)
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

  const displayProject = filteredProjects.find((p) => p.id === hoveredId) ?? null

  if (projects.length === 0) {
    return null
  }

  return (
    <section id="portfolio" className="py-24 sm:py-36 relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <SectionHeading
          label={t('label')}
          title={t('title')}
          description={t('description')}
          align="left"
        />

        <div
          ref={filterRef}
          className={`flex flex-wrap gap-x-6 gap-y-3 mb-16 blur-in ${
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

        {/* Desktop: editorial list + sticky image panel */}
        <div className="hidden lg:grid lg:grid-cols-[1fr_440px] gap-16 items-start">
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
                    onHover={setHoveredId}
                  />
                ))}
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="sticky top-28">
            <div className="relative aspect-[3/4] overflow-hidden border border-border/40">
              {/* Empty state — visible until user hovers a project */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8 pointer-events-none">
                <div className="w-12 h-12 rounded-full border border-gold/20 flex items-center justify-center mb-5">
                  <div className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
                </div>
                <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-gold mb-3">
                  {t('preview')}
                </div>
                <p className="text-sm text-muted-foreground max-w-[200px] leading-relaxed">
                  {t('hoverHint')}
                </p>
              </div>

              <AnimatePresence mode="wait">
                {displayProject && (
                  <motion.div
                    key={displayProject.id}
                    initial={{ opacity: 0, scale: 1.06, clipPath: 'polygon(0 0, 0 0, 0 100%, 0 100%)' }}
                    animate={{ opacity: 1, scale: 1, clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)' }}
                    exit={{ opacity: 0, scale: 1.02, clipPath: 'polygon(100% 0, 100% 0, 100% 100%, 100% 100%)' }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={displayProject.image}
                      alt={displayProject.title}
                      fill
                      sizes="440px"
                      className="object-cover"
                    />
                    <VideoLoop
                      src={displayProject.preview}
                      poster={displayProject.image}
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />

                    <motion.div
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.25, duration: 0.5 }}
                      className="absolute bottom-0 inset-x-0 p-6"
                    >
                      <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-gold mb-2">
                        {categoryLabel(displayProject.category)}
                      </div>
                      <div className="font-title text-[2rem] text-foreground">
                        {displayProject.title}
                      </div>
                      <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground mt-2">
                        {displayProject.location} · {displayProject.year}
                      </div>
                    </motion.div>

                    <div className="absolute top-4 start-4 flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-gold animate-pulse" />
                      <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-gold">
                        {t('previewing')}
                      </span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="absolute -bottom-3 -end-3 w-full h-full border border-gold/10 -z-10 pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Mobile: card grid */}
        <div className="lg:hidden grid grid-cols-1 sm:grid-cols-2 gap-6">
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
  onHover,
}: {
  project: DocumentaryProject
  index: number
  onHover: (id: string | null) => void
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
        onMouseEnter={() => onHover(project.id)}
        onMouseLeave={() => onHover(null)}
        onFocus={() => onHover(project.id)}
        onBlur={() => onHover(null)}
        className="group block py-7 border-b border-border/40 hover:border-gold/30 transition-all duration-500 hover:translate-x-1.5"
      >
        <div className="flex items-start justify-between gap-8">
          <div className="flex items-start gap-6 flex-1 min-w-0">
            <span className="font-mono text-gold text-[11px] tracking-[0.16em] font-medium mt-2.5 shrink-0 tabular-nums">
              {num}
            </span>

            <div className="flex-1 min-w-0">
              <h3 className="font-title text-[2rem] sm:text-[2.5rem] text-foreground group-hover:text-gold transition-colors duration-400 truncate">
                {project.title}
              </h3>
              <div className="font-mono flex items-center gap-3 mt-2 text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                <span>{project.location}</span>
                <span className="text-gold/40">·</span>
                <span>{project.year}</span>
                <span className="text-gold/40">·</span>
                <span>{project.duration}</span>
              </div>
            </div>
          </div>

          <ArrowUpRight
            size={22}
            className="shrink-0 mt-2 text-muted-foreground/30 group-hover:text-gold group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all duration-300"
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
        <div className="aspect-[4/3] overflow-hidden relative mb-4">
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
          <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-background/10 to-transparent" />
          <div className="absolute top-3 start-3 flex items-center gap-2">
            <span className="font-mono text-gold text-[11px] tracking-[0.16em] font-medium">{num}</span>
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-foreground bg-background/60 backdrop-blur-sm px-2 py-1">
              {categoryLabel(project.category)}
            </span>
          </div>
        </div>
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-title text-[2rem] text-foreground group-hover:text-gold transition-colors">
            {project.title}
          </h3>
          <ArrowUpRight
            size={18}
            className="text-gold shrink-0 mt-0.5 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform"
          />
        </div>
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground mt-1.5">
          {project.location} · {project.year}
        </p>
      </Link>
    </div>
  )
}
