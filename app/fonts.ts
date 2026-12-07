import { Instrument_Serif, Inter, JetBrains_Mono } from 'next/font/google'

/**
 * Display / serif face: Instrument Serif
 *
 * Editorial, humanist serif. Replaces Syne for the "quiet editorial,
 * black and gold" direction (R1). Used for the name, section headings
 * and project titles. Variable --font-serif is also registered as
 * Tailwind font-serif; --font-display points to the same variable so all
 * existing font-display classes keep working without a mass-rename.
 *
 * Weight 400 only (Instrument Serif has no weight axis).
 * Italic variant loaded for pull-quotes in later chunks.
 */
export const displayFont = Instrument_Serif({
  subsets: ['latin'],
  weight: ['400'],
  style: ['normal', 'italic'],
  variable: '--font-serif',
  display: 'swap',
  preload: true,
})

// Alias: --font-display points to the same font so existing classes work.
// We set both variables in layout.tsx via the same className.
export const serifFont = displayFont

/**
 * Body/UI face: Inter
 *
 * Neutral grotesk. Zero readability friction at any size.
 */
export const bodyFont = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-body',
  display: 'swap',
  preload: true,
})

/**
 * Monospace face: JetBrains Mono
 * Technical, crisp code and metadata typography.
 */
export const monoFont = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-mono',
  display: 'swap',
  preload: true,
})
