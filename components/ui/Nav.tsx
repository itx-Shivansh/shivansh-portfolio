'use client'

import { identity } from '@/content/identity'
import { SectionId } from '@/lib/constants'
import { useScrollStore } from '@/lib/scrollStore'
import { sound } from '@/lib/sound'
import clsx from 'clsx'
import { motion, useReducedMotion } from 'motion/react'

export interface NavRailItem {
  id: string
  targetSection: SectionId
  label: string
}

export const NAV_ITEMS: NavRailItem[] = [
  {
    id: 'about',
    targetSection: 'journey',
    label: 'About',
  },
  {
    id: 'projects',
    targetSection: 'projects',
    label: 'Projects',
  },
  {
    id: 'skills',
    targetSection: 'skills',
    label: 'Skills',
  },
  {
    id: 'contact',
    targetSection: 'contact',
    label: 'Contact',
  },
]

/**
 * Desktop Nav Rail:
 * Editorial nav in Inter, with an expanding indicator line.
 * Active item: gold text and 64px gold line.
 * Inactive items: muted text and 32px line, expands to 64px and off-white on hover.
 */
export function NavRail() {
  const { activeSection, scrollToSection } = useScrollStore()
  const prefersReduced = useReducedMotion()

  const handleNavClick = (target: SectionId) => {
    sound.playClick()
    scrollToSection(target)
  }

  return (
    <nav aria-label="In-page navigation" className="hidden lg:block py-6">
      <ul className="space-y-4">
        {NAV_ITEMS.map((item) => {
          const isActive = activeSection === item.targetSection

          return (
            <li key={item.id}>
              <button
                onClick={() => handleNavClick(item.targetSection)}
                onMouseEnter={() => sound.playHover()}
                className="group flex items-center py-2 text-sm transition-colors duration-300 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent-gold rounded-sm"
                aria-label={`Jump to ${item.label} section`}
              >
                {/* Horizontal Indicator Line Container */}
                <span className="relative mr-4 h-[2px] w-16 flex items-center">
                  {isActive ? (
                    <motion.span
                      layoutId="navRailActiveLine"
                      className="absolute inset-y-0 left-0 h-[2px] w-16 rounded-full bg-accent-gold"
                      transition={
                        prefersReduced
                          ? { duration: 0 }
                          : { type: 'spring', stiffness: 380, damping: 30 }
                      }
                    />
                  ) : (
                    <span className="h-[2px] w-8 rounded-full bg-neutral-700 transition-all duration-300 ease-out group-hover:w-16 group-hover:bg-neutral-300" />
                  )}
                </span>
                {/* Label */}
                <span
                  className={clsx(
                    'transition-colors duration-300',
                    isActive
                      ? 'text-accent-gold'
                      : 'text-neutral-400 group-hover:text-neutral-100'
                  )}
                >
                  {item.label}
                </span>
              </button>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

/**
 * Global Nav Component:
 * Renders the mobile bottom dock bar and top-right status bar.
 * (Desktop aside is replaced by the left column's NavRail).
 */
export default function Nav() {
  const { activeSection, scrollToSection, selectedProject } = useScrollStore()
  const prefersReduced = useReducedMotion()

  if (selectedProject) return null

  const handleNavClick = (target: SectionId) => {
    sound.playClick()
    scrollToSection(target)
  }

  return (
    <>
      {/* ── Top-Right Status Bar (plain, muted, no pulse) ───────────────── */}
      <div className="fixed top-6 right-8 z-40 hidden md:flex items-center gap-6 text-[13px] tracking-wide text-neutral-400 pointer-events-auto select-none">
        <span>{identity.status.location}</span>
        <span>{identity.status.availability}</span>
      </div>

      {/* ── Mobile Floating Bottom Dock Bar ─────────────────────────────── */}
      <nav
        aria-label="Mobile navigation"
        className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 flex lg:hidden items-center gap-1 p-1.5 bg-[#0c0c0e]/90 backdrop-blur-xl border border-white/15 rounded-full pointer-events-auto select-none max-w-[92vw]"
      >
        {NAV_ITEMS.map((item) => {
          const isActive = activeSection === item.targetSection

          return (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.targetSection)}
              className="relative min-w-[48px] min-h-[44px] px-3.5 py-2 rounded-full flex flex-col items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent-gold"
              aria-label={`Navigate to ${item.label}`}
            >
              {isActive && (
                <motion.span
                  layoutId="mobileNavActivePill"
                  className="absolute inset-0 rounded-full bg-[#1c180e] border border-accent-gold/50"
                  transition={
                    prefersReduced
                      ? { duration: 0 }
                      : { type: 'spring', stiffness: 400, damping: 32 }
                  }
                />
              )}
              <span
                className={clsx(
                  'relative z-10 text-xs font-mono tracking-tight uppercase transition-colors',
                  isActive ? 'text-accent-gold font-bold' : 'text-neutral-400 hover:text-white'
                )}
              >
                {item.label}
              </span>
            </button>
          )
        })}
      </nav>
    </>
  )
}
