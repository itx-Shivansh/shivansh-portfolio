/**
 * /lib/motion/tokens.ts
 *
 * Single source of truth for every animation on the site.
 * All motion transitions, CSS transitions, and Tailwind arbitrary values
 * reference these constants — visual cohesion depends on nothing going rogue.
 */

// ─── Easing — CSS cubic-bezier equivalents ────────────────────────────────────
// Used in globals.css custom properties and Tailwind transitionTimingFunction.
export const easingCSS = {
  cinematic: 'cubic-bezier(0.76, 0, 0.24, 1)',
  snap: 'cubic-bezier(0.16, 1, 0.3, 1)',
  enter: 'cubic-bezier(0.33, 1, 0.68, 1)',
  exit: 'cubic-bezier(0.32, 0, 0.67, 0)',
  spring: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
} as const

// ─── Easing — Motion cubic-bezier tuples ─────────────────────────────────────
// Typed as readonly 4-number tuples for full TypeScript compatibility with motion.
export const motionEase = {
  cinematic: [0.76, 0, 0.24, 1] as const,
  snap: [0.16, 1, 0.3, 1] as const,
  enter: [0.33, 1, 0.68, 1] as const,
  exit: [0.32, 0, 0.67, 0] as const,
} as const

// ─── Duration scale in milliseconds (for CSS transitions / Tailwind duration-*) ─
export const durationMS = {
  fast: 150,
  base: 400,
  slow: 800,
  cinematic: 1400,
  epic: 2400,
} as const
