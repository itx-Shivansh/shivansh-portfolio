'use client'

import { useEffect, useRef, useCallback, useState } from 'react'
import { createPortal } from 'react-dom'
import { Project } from '@/content/projects'
import { gsap, ease, duration } from '@/lib/motion'
import { sound } from '@/lib/sound'
import { useScrollStore } from '@/lib/scrollStore'

interface ProjectDetailOverlayProps {
  project: Project | null
  onClose: () => void
}

/** Elements that can receive focus inside the dialog — used by the focus trap. */
const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

function ProjectPreviewVideo({ project }: { project: Project }) {
  const [error, setError] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)

  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  useEffect(() => {
    setError(false)
    const videoNode = videoRef.current

    if (videoNode && !prefersReduced) {
      const playPromise = videoNode.play()
      if (playPromise !== undefined) {
        playPromise.catch((err) => {
          // Ignore AbortError and NotAllowedError from autoplay policy or interruption
          if (err.name !== 'AbortError' && err.name !== 'NotAllowedError') {
            console.warn('Video play warning:', err)
          }
        })
      }
    }

    return () => {
      if (videoNode) {
        videoNode.pause()
      }
    }
  }, [project.id, prefersReduced])

  if (!project.previewVideo) return null

  const handleVideoError = (e: React.SyntheticEvent<HTMLVideoElement, Event>) => {
    const video = e.currentTarget
    const currentSrc = video.currentSrc || video.src || ''

    // Ignore empty-source error or missing video.error
    if (!currentSrc || currentSrc.endsWith('/') || !video.error) {
      return
    }

    // Only set error on real failure with non-empty src
    setError(true)
  }

  return (
    <div className="space-y-4">
      <h3 className="font-display text-2xl text-text-base">Project Preview</h3>
      <div className="relative flex aspect-video w-full items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-black">
        {error ? (
          <p className="font-mono text-xs text-neutral-500">Preview unavailable</p>
        ) : (
          <video
            key={project.id}
            ref={videoRef}
            src={project.previewVideo}
            autoPlay={!prefersReduced}
            muted
            loop
            playsInline
            controls
            tabIndex={-1}
            preload="metadata"
            aria-label={`Preview of ${project.title}`}
            onError={handleVideoError}
            className="h-full w-full object-contain"
          />
        )}
      </div>
    </div>
  )
}

export default function ProjectDetailOverlay({ project, onClose }: ProjectDetailOverlayProps) {
  const overlayRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const triggerRef = useRef<HTMLElement | null>(null)
  const lenis = useScrollStore((state) => state.lenis)

  const handleClose = useCallback(() => {
    sound.playClick()
    if (overlayRef.current && contentRef.current) {
      gsap.to(contentRef.current, {
        opacity: 0,
        y: 30,
        scale: 0.95,
        duration: duration.base,
        ease: ease.exit,
      })
      gsap.to(overlayRef.current, {
        opacity: 0,
        duration: duration.base,
        ease: ease.exit,
        onComplete: () => {
          if (lenis) lenis.start()
          onClose()
        },
      })
    } else {
      if (lenis) lenis.start()
      onClose()
    }
  }, [onClose, lenis])

  useEffect(() => {
    if (!project) return

    // Remember the element that opened the modal so focus can return to it on close.
    triggerRef.current = document.activeElement as HTMLElement | null

    sound.playTransition()

    if (lenis) lenis.stop()

    // Snapshot refs to avoid stale closure in cleanup
    const overlayNode = overlayRef.current
    const contentNode = contentRef.current

    // Animate overlay entrance
    if (overlayNode && contentNode) {
      gsap.fromTo(
        overlayNode,
        { opacity: 0 },
        { opacity: 1, duration: duration.base, ease: ease.enter }
      )
      gsap.fromTo(
        contentNode,
        { opacity: 0, y: 50, scale: 0.95 },
        { opacity: 1, y: 0, scale: 1, duration: duration.slow, ease: ease.snap, delay: 0.05 }
      )
    }

    // Move focus into the dialog on open (close control, else the dialog itself).
    if (closeButtonRef.current) {
      closeButtonRef.current.focus()
    } else if (contentNode) {
      contentNode.setAttribute('tabindex', '-1')
      contentNode.focus()
    }

    // Keyboard accessibility: Escape to close, Tab cycles inside the dialog.
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        handleClose()
        return
      }

      if (e.key !== 'Tab') return

      const container = contentRef.current
      if (!container) return

      const nodes = Array.from(
        container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
      ).filter((el) => el.offsetParent !== null || el === document.activeElement)

      if (nodes.length === 0) {
        e.preventDefault()
        return
      }

      const first = nodes[0]
      const last = nodes[nodes.length - 1]
      const active = document.activeElement

      if (e.shiftKey) {
        if (active === first || !container.contains(active)) {
          e.preventDefault()
          last.focus()
        }
      } else if (active === last || !container.contains(active)) {
        e.preventDefault()
        first.focus()
      }
    }

    // Prevent ALL wheel/touch events inside modal from leaking to background
    const preventLeak = (e: Event) => e.stopPropagation()

    // Capture phase so Escape still reaches us while focus sits on a native
    // control (e.g. the <video controls> media UI) that would otherwise swallow
    // the keydown before it bubbles up to window.
    window.addEventListener('keydown', handleKeyDown, { capture: true })
    if (overlayNode) {
      overlayNode.addEventListener('wheel', preventLeak, { capture: true })
      overlayNode.addEventListener('touchmove', preventLeak, { capture: true })
    }
    document.body.style.overflow = 'hidden' // Lock background scroll while modal open
    document.documentElement.style.overflow = 'hidden' // Also lock html element to be safe

    return () => {
      window.removeEventListener('keydown', handleKeyDown, { capture: true })
      if (overlayNode) {
        overlayNode.removeEventListener('wheel', preventLeak, { capture: true })
        overlayNode.removeEventListener('touchmove', preventLeak, { capture: true })
      }
      document.body.style.overflow = ''
      document.documentElement.style.overflow = ''

      // Return focus to the card that opened the modal. MainShell hides <main>
      // while the modal is open, so document.activeElement can already be <body>
      // by the time this effect runs — resolve the exact opening card button as a
      // fallback so focus lands on the trigger, not the page body.
      const stored = triggerRef.current
      const trigger =
        stored && stored !== document.body && document.contains(stored)
          ? stored
          : Array.from(
              document.querySelectorAll<HTMLButtonElement>('button[aria-label^="Open details"]')
            ).find(
              (btn) => btn.getAttribute('aria-label') === `Open details for ${project.title}`
            ) || null

      if (trigger && typeof trigger.focus === 'function') {
        requestAnimationFrame(() => trigger.focus())
      }
    }
  }, [project, handleClose, lenis])

  if (!project) return null

  const overlayContent = (
    <div
      ref={overlayRef}
      className="fixed inset-0 flex items-center justify-center overflow-y-auto bg-black/80 p-4 backdrop-blur-md sm:p-6 select-none h-dvh min-h-dvh"
      style={{
        zIndex: 2147483647,
        isolation: 'isolate',
      }}
      onClick={handleClose}
      onWheel={(e) => e.stopPropagation()}
      onTouchMove={(e) => e.stopPropagation()}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-detail-title"
    >
      {/* Modal Container */}
      <div
        ref={contentRef}
        onClick={(e) => e.stopPropagation()} // Prevent click inside modal from closing
        className="relative my-auto w-full max-w-[56rem] space-y-8 overflow-y-auto max-h-[85dvh] rounded-xl border border-white/10 bg-[#050505] p-5 sm:p-8"
      >
        {/* Close control */}
        <div className="flex justify-end">
          <button
            ref={closeButtonRef}
            onClick={handleClose}
            data-cursor="interactive"
            data-cursor-text="CLOSE"
            className="rounded-sm font-body text-sm text-text-muted-ed transition-colors hover:text-text-base focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent-gold"
          >
            Close
          </button>
        </div>

        {/* Title, role line, hook */}
        <div className="space-y-4">
          <h2
            id="project-detail-title"
            className="font-display text-[clamp(1.75rem,1.2rem+1.6vw,2.5rem)] leading-[1.1] tracking-[-0.01em] text-text-base"
          >
            {project.title}
          </h2>
          <p className="font-body text-[15px] text-text-muted-ed">{project.role}</p>
          <p className="max-w-[62ch] font-body text-[17px] leading-relaxed text-[rgba(237,232,221,0.85)]">
            {project.hook}
          </p>
        </div>

        {/* Meta row — technologies as one muted line */}
        <p className="font-body text-sm text-text-muted-ed">{project.technologies.join(' · ')}</p>

        {/* Capability & Architecture Section (data-driven) OR Generic Highlights */}
        {project.capabilities && project.architectureHighlights ? (
          <>
            {/* Capabilities */}
            <div className="space-y-3">
              <h3 className="font-display text-2xl text-text-base">
                {project.sectionTitle || 'Capabilities & Highlights'}
              </h3>
              <div>
                {project.capabilities.map((cap, idx) => (
                  <div
                    key={idx}
                    className="border-t border-[color:var(--color-rule)] py-5 first:border-t-0"
                  >
                    <h4 className="font-body text-base font-semibold text-text-base">
                      {cap.title}
                    </h4>
                    <p className="mt-2 max-w-[62ch] font-body text-[15px] leading-relaxed text-text-muted-ed">
                      {cap.description}
                    </p>
                    <p className="mt-2 font-body text-[13px] text-text-muted-ed">
                      {cap.keyConcepts.join(' · ')}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Architecture & Engineering Highlights */}
            <div className="space-y-3">
              <h3 className="font-display text-2xl text-text-base">
                Architecture &amp; Engineering Highlights
              </h3>
              <ul>
                {project.architectureHighlights.map((highlight, idx) => (
                  <li
                    key={idx}
                    className="border-t border-[color:var(--color-rule)] py-4 first:border-t-0 first:pt-0 font-body text-[15px] leading-relaxed text-text-base"
                  >
                    {highlight}
                  </li>
                ))}
              </ul>
            </div>
          </>
        ) : (
          <div className="space-y-3">
            <h3 className="font-display text-2xl text-text-base">
              Key Architecture &amp; Highlights
            </h3>
            <ul>
              {project.highlights.map((highlight, idx) => (
                <li
                  key={idx}
                  className="border-t border-[color:var(--color-rule)] py-4 first:border-t-0 first:pt-0 font-body text-[15px] leading-relaxed text-text-base"
                >
                  {highlight}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Project Preview Video */}
        <ProjectPreviewVideo project={project} />

        {/* Footer Actions / Links */}
        <div className="flex flex-wrap items-center gap-6">
          {project.links.github && (
            <a
              href={project.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-sm font-body text-sm text-text-muted-ed underline-offset-4 transition-colors hover:text-text-base hover:underline hover:decoration-accent-gold focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent-gold"
            >
              GitHub ↗
            </a>
          )}

          {project.links.live && project.links.live !== '#' && project.links.live.trim() !== '' && (
            <a
              href={project.links.live}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md bg-accent-gold px-4 py-2 font-body text-sm font-semibold text-black transition-[filter] hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505]"
            >
              Live ↗
            </a>
          )}
        </div>
      </div>
    </div>
  )

  return createPortal(overlayContent, document.body)
}
