'use client'

import { useRef, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { projects, Project } from '@/content/projects'
import { useScrollStore } from '@/lib/scrollStore'
import { sound } from '@/lib/sound'
import ProjectDetailOverlay from '@/components/scenes/ProjectDetailOverlay'

/** A live link only counts when it is a real URL. */
const isRealLiveUrl = (url?: string) => !!url && url.trim() !== '' && url.trim() !== '#'

const LINK_CLASS =
  'pointer-events-auto rounded-sm text-[14px] text-neutral-400 decoration-accent-gold underline-offset-4 transition-colors hover:text-white hover:underline focus:outline-none focus-visible:text-white focus-visible:underline focus-visible:ring-1 focus-visible:ring-accent-gold'

export default function ProjectsList() {
  const { selectedProject, setSelectedProject } = useScrollStore()
  const prefersReduced = useReducedMotion()
  const [failedIds, setFailedIds] = useState<Record<string, boolean>>({})
  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({})
  const playingId = useRef<string | null>(null)

  /**
   * Preview video only ever plays where hovering is meaningful:
   * a real pointer that can hover, and no reduced-motion preference.
   * Everywhere else the card keeps its still frame.
   */
  const canPlayOnHover = () => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false
    if (prefersReduced) return false
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
    if (!window.matchMedia('(hover: hover)').matches) return false
    if (!window.matchMedia('(pointer: fine)').matches) return false
    return true
  }

  const playPreview = (id: string) => {
    if (!canPlayOnHover()) return
    const el = videoRefs.current[id]
    if (!el) return
    const current = playingId.current
    if (current && current !== id) videoRefs.current[current]?.pause()
    playingId.current = id
    const started = el.play()
    if (started && typeof started.catch === 'function') {
      started.catch((err: unknown) => {
        const name = (err as { name?: string } | null)?.name
        // AbortError (seek interrupted) and NotAllowedError (autoplay policy)
        // are expected and harmless for decorative media.
        if (name === 'AbortError' || name === 'NotAllowedError') return
      })
    }
  }

  const pausePreview = (id: string) => {
    videoRefs.current[id]?.pause()
    if (playingId.current === id) playingId.current = null
  }

  const handleCardClick = (project: Project) => {
    sound.playClick()
    setSelectedProject(project)
  }

  return (
    <section id="projects" className="relative w-full space-y-6 scroll-mt-20">
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: prefersReduced ? 0 : 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="space-y-2"
      >
        <h2 className="font-display font-bold text-white text-[clamp(2rem,1.2rem_+_2.2vw,2.75rem)] tracking-[-0.01em] leading-[1.1]">
          Featured Work
        </h2>
        <p className="text-xs sm:text-sm text-neutral-400">
          Selected AI, full-stack, and automation applications. Click any project to inspect architecture and details.
        </p>
      </motion.div>

      {/* HTML Cards List with lg hover-dimming */}
      <div className="space-y-4 lg:group/projects">
        {projects.map((project, index) => {
          const showVideo = !!project.previewVideo && !failedIds[project.id]

          return (
            <motion.div
              key={project.id}
              initial={prefersReduced ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{
                duration: prefersReduced ? 0 : 0.5,
                delay: prefersReduced ? 0 : index * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              whileHover={prefersReduced ? {} : { y: -4 }}
              onPointerEnter={() => playPreview(project.id)}
              onPointerLeave={() => pausePreview(project.id)}
              onMouseEnter={() => sound.playHover()}
              onFocus={() => playPreview(project.id)}
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                  pausePreview(project.id)
                }
              }}
              className="group relative block w-full rounded-xl border border-white/10 bg-surface-card p-5 text-left transition-colors duration-300 hover:border-accent-gold/40 has-[:focus-visible]:border-accent-gold/40 lg:group-hover/projects:opacity-60 lg:hover:!opacity-100"
            >
              {/* Primary clickable area: sibling to the links below, no nesting */}
              <button
                type="button"
                onClick={() => handleCardClick(project)}
                className="absolute inset-0 z-0 h-full w-full rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold"
                aria-label={`Open details for ${project.title}`}
              />

              <div className="pointer-events-none relative z-[1] space-y-4">
                {/* 1. Media — still frame from the preview video */}
                {showVideo ? (
                  <div className="relative aspect-video w-full overflow-hidden rounded-lg border border-white/10 bg-black">
                    <video
                      ref={(el) => {
                        videoRefs.current[project.id] = el
                      }}
                      src={`${project.previewVideo}#t=0.1`}
                      preload="metadata"
                      muted
                      loop
                      playsInline
                      aria-hidden="true"
                      tabIndex={-1}
                      onError={() =>
                        setFailedIds((prev) => ({ ...prev, [project.id]: true }))
                      }
                      className="h-full w-full object-cover"
                    />
                  </div>
                ) : (
                  <div className="aspect-video w-full rounded-lg border border-white/10 bg-surface-card" />
                )}

                {/* 2. Title */}
                <h3 className="font-display font-normal text-neutral-50 text-2xl tracking-normal">
                  {project.title}
                </h3>

                {/* 3. Role */}
                <p className="text-[13px] leading-relaxed text-neutral-400">{project.role}</p>

                {/* 4. Hook */}
                <p className="max-w-[60ch] text-[15px] leading-relaxed text-neutral-400">
                  {project.hook}
                </p>

                {/* 5. Technologies — one plain line */}
                <p className="text-[13px] leading-relaxed text-neutral-400">
                  {project.technologies.join(' · ')}
                </p>

                {/* 6. Links — sit above the overlay button */}
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-1">
                  {project.links.github && (
                    <a
                      href={project.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => sound.playClick()}
                      onMouseEnter={() => sound.playHover()}
                      className={LINK_CLASS}
                      aria-label={`${project.title} on GitHub (opens in a new tab)`}
                    >
                      GitHub ↗
                    </a>
                  )}

                  {isRealLiveUrl(project.links.live) && (
                    <a
                      href={project.links.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => sound.playClick()}
                      onMouseEnter={() => sound.playHover()}
                      className={LINK_CLASS}
                      aria-label={`${project.title} live site (opens in a new tab)`}
                    >
                      Live ↗
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>

      {/* Modal Detail Overlay — restyled in R6 */}
      <ProjectDetailOverlay
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  )
}
