/**
 * AwardsMarquee
 *
 * Continuous-scrolling band of award names.
 */
'use client'

import { motion } from 'framer-motion'

interface AwardsMarqueeProps {
  /** Awards / press mentions. Empty = nothing is shown. */
  items: string[]
}

export default function AwardsMarquee({ items }: AwardsMarqueeProps) {
  if (items.length === 0) return null
  const AWARDS = items
  return (
    <div
      className="relative w-full overflow-hidden border-y border-border/40 bg-card/30 py-8"
      aria-hidden="true"
    >
      <motion.div
        className="flex gap-12 whitespace-nowrap will-change-transform"
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
      >
        {[...AWARDS, ...AWARDS].map((award, i) => (
          <span
            key={i}
            className="flex items-center gap-12 font-title italic text-[2rem] sm:text-[2.5rem] text-muted-foreground/50 hover:text-gold transition-colors duration-500"
          >
            {award}
            <span className="w-1.5 h-1.5 rounded-full bg-gold/60 shrink-0" />
          </span>
        ))}
      </motion.div>
    </div>
  )
}
