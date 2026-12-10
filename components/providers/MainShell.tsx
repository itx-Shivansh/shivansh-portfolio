'use client'

import clsx from 'clsx'
import { motion, useReducedMotion, type Variants } from 'motion/react'
import { identity } from '@/content/identity'
import { contact } from '@/content/contact'
import { useScrollStore } from '@/lib/scrollStore'
import { sound } from '@/lib/sound'
import { NavRail } from '@/components/ui/Nav'
import { motionEase } from '@/lib/motion/tokens'

export default function MainShell({ children }: { children: React.ReactNode }) {
  const selectedProject = useScrollStore((state) => state.selectedProject)
  const scrollToSection = useScrollStore((state) => state.scrollToSection)
  const prefersReduced = useReducedMotion()

  const [firstName, lastName] = identity.name.split(' ')

  const socialLinks = [
    ...contact.socials.map((social) => ({
      label: social.label,
      href: social.url,
      ariaLabel: `${social.label} Profile`,
      external: true,
    })),
    {
      label: 'Email',
      href: `mailto:${contact.email}`,
      ariaLabel: 'Send Email',
      external: false,
    },
  ]

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: prefersReduced ? 0 : 0.08,
        delayChildren: prefersReduced ? 0 : 0.1,
      },
    },
  }

  // `hidden` MUST be identical on the server and on the first client render.
  // `useReducedMotion()` reads a client-only media query, so branching the
  // initial style on it made the server emit the animated initial
  // (opacity:0/translateY(14px)) while a reduced-motion client hydrated the
  // static one (opacity:1) — a React hydration mismatch. Reduced motion is now
  // honoured purely through a zero-length transition on `visible`.
  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 14 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: prefersReduced ? 0 : 0.5, ease: motionEase.snap },
    },
  }

  return (
    <main
      id="main-content"
      className={clsx(
        'relative transition-opacity duration-500 bg-transparent',
        selectedProject
          ? 'pointer-events-none opacity-0 invisible -z-10'
          : 'z-[20] opacity-100 visible'
      )}
    >
      <div className="mx-auto max-w-[1280px] px-6 sm:px-12 lg:px-16 bg-transparent">
        <div className="lg:flex lg:justify-between lg:gap-12 bg-transparent">
          {/* ── Fixed Left Column (Sticky at lg and up) ──────────────────── */}
          <header className="lg:sticky lg:top-0 lg:flex lg:max-h-dvh lg:h-dvh lg:w-[44%] lg:flex-col lg:justify-between lg:py-20 xl:py-24 pt-16 pb-10 bg-transparent select-none min-w-0">
            {/* Top Identity Block */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="container-inline min-w-0 space-y-6 lg:space-y-8 mb-12 lg:mb-0"
            >
              {/* Name — editorial serif; "Raj" is the only gold element */}
              <motion.h1
                variants={itemVariants}
                aria-label={identity.name}
                className="font-display font-normal leading-[0.95] tracking-[-0.02em] text-white text-[clamp(3rem,28.6cqw,9rem)]"
              >
                <span className="block">{firstName}</span>
                <span className="block italic text-accent-gold">{lastName}</span>
              </motion.h1>

              {/* Role Line */}
              <motion.p
                variants={itemVariants}
                className="text-lg sm:text-xl text-neutral-100 font-normal"
              >
                {identity.role}
              </motion.p>

              {/* Tagline & Positioning Statement */}
              <motion.div variants={itemVariants} className="space-y-3 max-w-[36ch]">
                <p className="text-[15px] sm:text-base leading-relaxed text-neutral-400">
                  {identity.tagline}
                </p>
                <p className="text-[15px] sm:text-base leading-relaxed text-neutral-400">
                  {identity.positioningStatement}
                </p>
              </motion.div>
            </motion.div>

            {/* Middle: Desktop Nav Rail */}
            <NavRail />

            {/* Bottom Actions & Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: prefersReduced ? 0 : 0.5, delay: prefersReduced ? 0 : 0.35, ease: motionEase.snap }}
              className="space-y-8 pt-10 lg:pt-0"
            >
              {/* Primary Action + Resume Text Link */}
              <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
                <motion.button
                  onClick={() => {
                    sound.playClick()
                    scrollToSection('contact')
                  }}
                  onMouseEnter={() => sound.playHover()}
                  whileHover={prefersReduced ? {} : { scale: 1.03 }}
                  whileTap={prefersReduced ? {} : { scale: 0.98 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                  className="rounded-lg bg-accent-gold px-6 py-3 text-sm font-medium text-black transition-colors hover:bg-[#e0a700] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                  aria-label="Jump to Contact section"
                >
                  {identity.ctas.primary}
                </motion.button>

                <motion.a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => sound.playClick()}
                  onMouseEnter={() => sound.playHover()}
                  transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                  className="inline-flex items-center gap-1.5 text-sm text-neutral-300 transition-colors hover:text-white rounded-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent-gold"
                  aria-label="Download Resume PDF"
                >
                  <span>{identity.ctas.resume}</span>
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v11m0 0l-3.5-3.5M12 15l3.5-3.5M5 19h14" />
                  </svg>
                </motion.a>
              </div>

              {/* Social Links Row */}
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    {...(social.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    onMouseEnter={() => sound.playHover()}
                    className="text-sm text-neutral-400 transition-colors hover:text-neutral-100 rounded-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent-gold"
                    aria-label={social.ariaLabel}
                  >
                    {social.label}
                  </a>
                ))}
              </div>
            </motion.div>
          </header>

          {/* ── Scrolling Right Column (Normal Document Flow) ───────────── */}
          <div className="lg:w-[54%] min-w-0 py-12 lg:py-20 xl:py-24 bg-transparent space-y-24 sm:space-y-32">
            {children}
          </div>
        </div>
      </div>
    </main>
  )
}
