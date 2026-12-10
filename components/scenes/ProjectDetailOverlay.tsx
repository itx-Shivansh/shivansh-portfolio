'use client'

import { useEffect, useRef, useCallback, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Project } from '@/content/projects'
import { motionEase } from '@/lib/motion/tokens'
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
  const [playing, setPlaying] = useState(false)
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

  /** Single toggle used by the pause/play control below the video. */
  const togglePlayback = () => {
    const videoNode = videoRef.current
    if (!videoNode) return

    if (videoNode.paused) {
      const playPromise = videoNode.play()
      if (playPromise !== undefined) {
        playPromise.catch((err) => {
          if (err.name !== 'AbortError' && err.name !== 'NotAllowedError') {
            console.warn('Video play warning:', err)
          }
        })
      }
    } else {
      videoNode.pause()
    }
  }

  return (
    <div className="space-y-4">
      <h3 className="font-display text-2xl text-text-base">Project Preview</h3>
      <div className="relative flex aspect-video w-full items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-black">
        {error ? (
          <p className="font-mono text-xs text-neutral-400">Preview unavailable</p>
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
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onError={handleVideoError}
            className="h-full w-full object-contain"
          />
        )}
      </div>

      {!error && (
        // Text toggle driven by the video's own play/pause events, so it stays
        // correct when the user operates the native controls or when autoplay is
        // off (reduced motion opens the dialog paused → "Play preview").
        <button
          type="button"
          onClick={togglePlayback}
          className="rounded-sm font-body text-[13px] text-text-muted-ed transition-colors hover:text-text-base focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent-gold"
        >
          {playing ? 'Pause preview' : 'Play preview'}
        </button>
      )}
    </div>
  )
}

export default function ProjectDetailOverlay({ project, onClose }: ProjectDetailOverlayProps) {
  const overlayRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const triggerRef = useRef<HTMLElement | null>(null)
  const lastProjectRef = useRef<Project | null>(null)
  const lenis = useScrollStore((state) => state.lenis)
  const shouldReduceMotion = useReducedMotion()

  // Portal target is only available on the client.
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])

  const handleClose = useCallback(() => {
    sound.playClick()
    // Pause the preview as soon as closing begins — it should not keep playing
    // (or stay audible) while the dialog fades out.
    overlayRef.current?.querySelector('video')?.pause()
    onClose()
  }, [onClose])

  useEffect(() => {
    if (!project) return

    // Remember the project + the element that opened the modal so focus can
    // return to it once the exit animation has finished.
    lastProjectRef.current = project
    triggerRef.current = document.activeElement as HTMLElement | null

    sound.playTransition()

    if (lenis) lenis.stop()

    // Snapshot refs to avoid stale closure in cleanup
    const overlayNode = overlayRef.current

    // Move focus into the dialog on open (close control, else the dialog itself).
    if (closeButtonRef.current) {
      closeButtonRef.current.focus()
    } else if (contentRef.current) {
      contentRef.current.setAttribute('tabindex', '-1')
      contentRef.current.focus()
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

    // Cleanup runs as soon as closing begins (the parent clears `project`, which
    // unmounts this effect while AnimatePresence keeps the DOM around for the
    // exit animation). It removes the key trap immediately and deliberately
    // leaves the scroll lock + Lenis in place — those are released in
    // `handleExitComplete` once the fade-out has finished.
    return () => {
      window.removeEventListener('keydown', handleKeyDown, { capture: true })
      if (overlayNode) {
        overlayNode.removeEventListener('wheel', preventLeak, { capture: true })
        overlayNode.removeEventListener('touchmove', preventLeak, { capture: true })
      }
    }
  }, [project, handleClose, lenis])

  // Runs once the exit animation has fully completed: release the scroll lock,
  // restart Lenis and return focus to the card that opened the modal.
  const handleExitComplete = useCallback(() => {
    document.body.style.overflow = ''
    document.documentElement.style.overflow = ''

    const activeLenis = useScrollStore.getState().lenis
    if (activeLenis) activeLenis.start()

    // Return focus to the card that opened the modal. MainShell hides <main>
    // while the modal is open, so document.activeElement can already be <body>
    // by the time the modal opened — resolve the exact opening card button as a
    // fallback so focus lands on the trigger, not the page body.
    const stored = triggerRef.current
    const opened = lastProjectRef.current
    const trigger =
      stored && stored !== document.body && document.contains(stored)
        ? stored
        : opened
          ? Array.from(
              document.querySelectorAll<HTMLButtonElement>('button[aria-label^="Open details"]')
            ).find((btn) => btn.getAttribute('aria-label') === `Open details for ${opened.title}`) ||
            null
          : null

    if (trigger && typeof trigger.focus === 'function') {
      // preventScroll keeps the page scroll position byte-for-byte identical to
      // what it was before the modal opened (browsers otherwise scroll the
      // focused element into view, nudging the page a few pixels).
      requestAnimationFrame(() => trigger.focus({ preventScroll: true }))
    }
  }, [])

  const reduce = shouldReduceMotion === true

  if (!mounted) return null

  const overlayContent = (
    <AnimatePresence onExitComplete={handleExitComplete}>
      {project && (
        <motion.div
          key={project.id}
          ref={overlayRef}
          className="fixed inset-0 flex items-center justify-center overflow-y-auto bg-black/80 p-4 backdrop-blur-md sm:p-6 select-none h-dvh min-h-dvh"
          style={{
            zIndex: 2147483647,
            isolation: 'isolate',
          }}
          initial={{ opacity: 0 }}
          animate={{
            opacity: 1,
            transition: reduce ? { duration: 0.01 } : { duration: 0.25, ease: motionEase.enter },
          }}
          exit={{
            opacity: 0,
            transition: reduce ? { duration: 0.01 } : { duration: 0.2, ease: motionEase.exit },
          }}
          onClick={handleClose}
          onWheel={(e) => e.stopPropagation()}
          onTouchMove={(e) => e.stopPropagation()}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-detail-title"
        >
          {/* Modal Container */}
          <motion.div
            ref={contentRef}
            onClick={(e) => e.stopPropagation()} // Prevent click inside modal from closing
            className="relative my-auto w-full max-w-[56rem] space-y-8 overflow-y-auto max-h-[85dvh] rounded-xl border border-white/10 bg-[#050505] p-5 sm:p-8"
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24 }}
            animate={{
              opacity: 1,
              y: 0,
              transition: reduce ? { duration: 0.01 } : { duration: 0.35, ease: motionEase.snap },
            }}
            exit={
              reduce
                ? { opacity: 0, transition: { duration: 0.01 } }
                : { opacity: 0, y: 24, transition: { duration: 0.2, ease: motionEase.exit } }
            }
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
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )

  return createPortal(overlayContent, document.body)
}
