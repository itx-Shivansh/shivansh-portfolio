'use client'

import { useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'motion/react'
import { skillGroups } from '@/content/skills'
import { sound } from '@/lib/sound'
import SpotlightCard from '@/components/ui/SpotlightCard'
import CountUp from '@/components/ui/CountUp'

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  Programming: (
    <svg className="w-5 h-5 text-accent-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  ),
  Frontend: (
    <svg className="w-5 h-5 text-accent-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <rect width="20" height="14" x="2" y="3" rx="2" />
      <line x1="8" x2="16" y1="21" y2="21" />
      <line x1="12" x2="12" y1="17" y2="21" />
    </svg>
  ),
  Backend: (
    <svg className="w-5 h-5 text-accent-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <rect width="20" height="8" x="2" y="2" rx="2" />
      <rect width="20" height="8" x="2" y="14" rx="2" />
      <line x1="6" x2="6.01" y1="6" y2="6" />
      <line x1="6" x2="6.01" y1="18" y2="18" />
    </svg>
  ),
  Databases: (
    <svg className="w-5 h-5 text-accent-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <ellipse cx="12" cy="5" rx="9" ry="3" />
      <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
      <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
    </svg>
  ),
  'Artificial Intelligence': (
    <svg className="w-5 h-5 text-accent-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 2a10 10 0 0 1 10 10c0 4.418-2.865 8.166-6.839 9.489a2 2 0 0 1-1.344-.067l-2.025-.81a2 2 0 0 0-1.584 0l-2.025.81a2 2 0 0 1-1.344.067C4.865 20.166 2 16.418 2 12A10 10 0 0 1 12 2z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  ),
  Tools: (
    <svg className="w-5 h-5 text-accent-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
    </svg>
  ),
}

export default function SkillsScene() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null)
  const prefersReduced = useReducedMotion()

  const filteredGroups = activeCategory
    ? skillGroups.filter((g) => g.category === activeCategory)
    : skillGroups

  return (
    <section
      id="skills"
      className="relative w-full select-none space-y-8 scroll-mt-20"
    >
      <div className="w-full space-y-8 z-10 relative pointer-events-auto select-none">
        {/* ── Top Header Row: Stacked Full Width ──────────────────────── */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: prefersReduced ? 0 : 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-4"
        >
          <div className="inline-flex items-center gap-2.5 rounded-full border border-accent-gold/30 bg-surface-card px-4 py-1.5 shadow-lg">
            <span className="w-2 h-2 rounded-full bg-accent-gold animate-pulse" />
            <span className="font-mono text-xs font-bold text-accent-gold tracking-widest uppercase">
              Skills &amp; Competencies
            </span>
          </div>
          <h2 className="font-display font-extrabold text-[clamp(2rem,1.2rem_+_2.2vw,2.75rem)] tracking-[-0.01em] leading-[1.1]">
            <span className="text-white">Skills &amp; </span>
            <span className="text-accent-gold">Competencies</span>
          </h2>
          <div className="flex items-center gap-3 text-neutral-300 text-sm font-normal tracking-wide">
            <span className="w-6 h-[2px] bg-accent-gold rounded-full inline-block" />
            <p>A curated overview of my technical expertise across different domains and technologies.</p>
          </div>
        </motion.div>

        {/* ── Category Filter Pills: Wrapping Row ───────────────────── */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => {
              sound.playClick()
              setActiveCategory(null)
            }}
            onMouseEnter={() => sound.playHover()}
            className={`relative rounded-full border px-4 py-2 font-mono text-xs font-bold transition-colors ${
              activeCategory === null
                ? 'border-accent-gold text-accent-gold'
                : 'border-white/10 bg-surface-card hover:bg-surface-card-hover text-neutral-400 hover:border-white/30 hover:text-white'
            }`}
          >
            {activeCategory === null && (
              <motion.span
                layoutId="activeSkillCategoryFilter"
                className="absolute inset-0 rounded-full bg-[#1a1710] border border-accent-gold shadow-[0_0_12px_rgb(var(--color-accent-gold-rgb)/0.2)]"
                transition={
                  prefersReduced
                    ? { duration: 0 }
                    : { type: 'spring', stiffness: 400, damping: 30 }
                }
              />
            )}
            <span className="relative z-10">ALL ({skillGroups.length})</span>
          </button>

          {skillGroups.map((group) => {
            const isSelected = activeCategory === group.category
            return (
              <button
                key={group.category}
                onClick={() => {
                  sound.playClick()
                  setActiveCategory(isSelected ? null : group.category)
                }}
                onMouseEnter={() => sound.playHover()}
                className={`relative rounded-full border px-4 py-2 font-mono text-xs font-semibold transition-colors ${
                  isSelected
                    ? 'border-accent-gold text-accent-gold'
                    : 'border-white/10 bg-surface-card hover:bg-surface-card-hover text-neutral-400 hover:border-white/30 hover:text-white'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="activeSkillCategoryFilter"
                    className="absolute inset-0 rounded-full bg-[#1a1710] border border-accent-gold shadow-[0_0_12px_rgb(var(--color-accent-gold-rgb)/0.2)]"
                    transition={
                      prefersReduced
                        ? { duration: 0 }
                        : { type: 'spring', stiffness: 400, damping: 30 }
                    }
                  />
                )}
                <span className="relative z-10">{group.category.toUpperCase()}</span>
              </button>
            )
          })}
        </div>

        {/* ── Skills Overview: Compact Full-Width Stat Row with Dynamic CountUp ── */}
        <SpotlightCard
          initial={prefersReduced ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: prefersReduced ? 0 : 0.5, ease: [0.16, 1, 0.3, 1] }}
          spotlightColor="rgba(245, 184, 0, 0.15)"
          borderColor="rgba(245, 184, 0, 0.4)"
          className="w-full p-5 sm:p-6 shadow-2xl"
        >
          <div className="space-y-4">
            <div className="flex items-center gap-2.5 border-b border-white/10 pb-3">
              <div className="w-7 h-7 rounded-lg bg-[#1a1710] border border-accent-gold/40 flex items-center justify-center text-accent-gold">
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
              <h3 className="font-body text-sm sm:text-base font-semibold text-accent-gold tracking-normal">
                Skills Overview
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
              {/* Stat 1 */}
              <div className="space-y-0.5">
                <div className="font-display text-2xl sm:text-3xl font-extrabold text-white">
                  <CountUp to={6} />
                </div>
                <div className="text-xs text-neutral-400 font-medium">Categories</div>
              </div>

              {/* Stat 2 */}
              <div className="space-y-0.5 pt-3 sm:pt-0 sm:pl-6">
                <div className="font-display text-2xl sm:text-3xl font-extrabold text-white">
                  <CountUp to={22} suffix="+" />
                </div>
                <div className="text-xs text-neutral-400 font-medium">Technologies</div>
              </div>

              {/* Stat 3 */}
              <div className="space-y-0.5 pt-3 sm:pt-0 sm:pl-6">
                <div className="font-body text-lg sm:text-xl font-semibold text-accent-gold tracking-normal">
                  Advanced
                </div>
                <div className="text-xs text-neutral-400 font-medium">In Problem Solving &amp; Building Solutions</div>
              </div>
            </div>
          </div>
        </SpotlightCard>

        {/* ── Category Skill Cards Grid (Single column with mouse-tracking spotlights) ── */}
        <motion.div layout className="grid grid-cols-1 gap-4">
          <AnimatePresence mode="popLayout">
            {filteredGroups.map((group) => (
              <SpotlightCard
                layout
                key={group.category}
                initial={prefersReduced ? false : { opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: prefersReduced ? 0 : 0.3, ease: [0.16, 1, 0.3, 1] }}
                spotlightColor="rgba(245, 184, 0, 0.12)"
                borderColor="rgba(245, 184, 0, 0.35)"
                className="group min-w-0 p-5 sm:p-6 shadow-2xl"
              >
                <div className="space-y-4">
                  {/* Card Header */}
                  <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-4">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-10 h-10 rounded-xl bg-[#1b1912] border border-accent-gold/30 flex items-center justify-center shrink-0 group-hover:border-accent-gold group-hover:shadow-[0_0_12px_rgb(var(--color-accent-gold-rgb)/0.3)] transition-all duration-300">
                        {CATEGORY_ICONS[group.category] || (
                          <svg className="w-5 h-5 text-accent-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <circle cx="12" cy="12" r="8" />
                          </svg>
                        )}
                      </div>
                      <h3 className="font-body text-base font-semibold text-white tracking-normal min-w-0 break-words group-hover:text-accent-gold transition-colors">
                        {group.category}
                      </h3>
                    </div>
                    <span className="shrink-0 font-mono text-[10px] font-bold text-accent-gold uppercase tracking-wider px-2 py-0.5 rounded-md bg-[#1a1710] border border-accent-gold/20">
                      {group.skills.length}
                    </span>
                  </div>

                  {/* Skill Pills */}
                  <div className="flex flex-wrap gap-2 pt-1">
                    {group.skills.map((skill, idx) => (
                      <motion.div
                        key={idx}
                        whileHover={prefersReduced ? {} : { scale: 1.04, y: -1 }}
                        transition={{ duration: 0.15 }}
                        onMouseEnter={() => sound.playHover()}
                        className="max-w-full rounded-xl border border-white/10 bg-surface-card hover:bg-[#1a1710] px-3 py-1.5 text-xs font-medium text-neutral-200 transition-all duration-200 hover:border-accent-gold/70 hover:text-accent-gold hover:shadow-[0_0_15px_rgb(var(--color-accent-gold-rgb)/0.25)] flex flex-wrap items-center justify-between gap-x-2 gap-y-1 cursor-default"
                      >
                        <span className="font-semibold text-white min-w-0 break-words">{skill.name}</span>
                        {skill.level && (
                          <span className="font-mono text-[10px] font-bold text-neutral-400 uppercase tracking-tight opacity-75 shrink-0">
                            {skill.level}
                          </span>
                        )}
                      </motion.div>
                    ))}
                  </div>
                </div>
              </SpotlightCard>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* ── Quote Card (Full Width Below Grid with spotlight) ─────────────── */}
        <SpotlightCard
          initial={prefersReduced ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: prefersReduced ? 0 : 0.5, ease: [0.16, 1, 0.3, 1] }}
          spotlightColor="rgba(245, 184, 0, 0.1)"
          className="w-full p-6 shadow-2xl"
        >
          <div className="space-y-3">
            <div className="text-accent-gold font-serif text-4xl leading-none">&ldquo;</div>
            <p className="text-neutral-200 text-xs sm:text-sm italic font-normal leading-relaxed">
              I focus on learning deeply, building consistently, and solving real-world problems with clean and efficient code.
            </p>
            <div className="font-mono text-xs font-bold text-accent-gold pt-1">
              &mdash; Shivansh Raj
            </div>
          </div>
        </SpotlightCard>
      </div>
    </section>
  )
}

