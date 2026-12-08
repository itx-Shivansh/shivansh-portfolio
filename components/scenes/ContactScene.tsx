'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'motion/react'
import { useScrollStore } from '@/lib/scrollStore'
import { sound } from '@/lib/sound'

const LINK_CLASS =
  'pointer-events-auto font-body text-sm text-text-muted-ed decoration-accent-gold underline-offset-4 transition-colors hover:text-text-base hover:underline focus:outline-none focus-visible:text-text-base focus-visible:underline focus-visible:ring-1 focus-visible:ring-accent-gold rounded-sm'

const FIELD_CLASS =
  'w-full rounded-md border border-white/15 bg-transparent px-3.5 py-3 font-body text-[15px] text-text-base placeholder:text-text-muted-ed transition-colors focus:border-accent-gold focus:outline-none focus:ring-1 focus:ring-accent-gold'

const LABEL_CLASS = 'block font-body text-[13px] text-text-muted-ed'

export default function ContactScene() {
  const { activeSection } = useScrollStore()
  const prefersReduced = useReducedMotion()
  const [formSubmitted, setFormSubmitted] = useState<boolean>(false)
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [copiedEmail, setCopiedEmail] = useState<boolean>(false)

  const [formData, setFormData] = useState({ name: '', email: '', message: '' })

  const directEmail = 'shivanshrajoo@gmail.com'

  useEffect(() => {
    if (activeSection === 'contact') {
      console.log(
        '%c🚀 Shivansh Raj — Portfolio System',
        'color: #F5B800; font-size: 16px; font-weight: bold; background: #07090f; padding: 6px 12px; border-radius: 6px;'
      )
      console.log(
        '%cMechanical Engineering @ DTU · AI Developer & Full-Stack Engineer',
        'color: #F5B800; font-size: 12px;'
      )
      console.log(`Direct Email: ${directEmail}`)
    }
  }, [activeSection, directEmail])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.name || !formData.email || !formData.message) return

    setIsSubmitting(true)
    setErrorMessage(null)

    const rawFormId = process.env.NEXT_PUBLIC_FORMSPREE_ID
    const cleanFormId = rawFormId
      ? rawFormId.trim().replace(/^https?:\/\/formspree\.io\/f\//, '')
      : ''

    // Helper to open mailto as seamless fallback
    const triggerMailtoFallback = () => {
      const subject = encodeURIComponent(`Portfolio Message from ${formData.name}`)
      const body = encodeURIComponent(
        `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
      )
      window.location.href = `mailto:${directEmail}?subject=${subject}&body=${body}`
    }

    if (!cleanFormId) {
      // Formspree Form ID not set in .env yet — use mailto & show success
      triggerMailtoFallback()
      sound.playSuccess()
      setFormSubmitted(true)
      setIsSubmitting(false)
      return
    }

    try {
      const response = await fetch(`https://formspree.io/f/${cleanFormId}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        sound.playSuccess()
        setFormSubmitted(true)
      } else {
        // If Formspree ID returns 404 or fails, fallback seamlessly
        triggerMailtoFallback()
        sound.playSuccess()
        setFormSubmitted(true)
      }
    } catch (err) {
      console.error('Formspree submission error:', err)
      triggerMailtoFallback()
      sound.playSuccess()
      setFormSubmitted(true)
    } finally {
      setIsSubmitting(false)
    }
  }

  const copyEmailToClipboard = () => {
    sound.playClick()
    navigator.clipboard.writeText(directEmail)
    setCopiedEmail(true)
    setTimeout(() => setCopiedEmail(false), 2500)
  }

  return (
    <section id="contact" className="relative w-full scroll-mt-20">
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: prefersReduced ? 0 : 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="space-y-12"
      >
        {/* Left Column: Heading, Lead, Email & Links */}
        <div className="w-full space-y-7">
          <h2 className="font-display font-extrabold text-[clamp(2rem,1.2rem_+_2.2vw,2.75rem)] tracking-[-0.01em] leading-[1.1] text-text-base">
            <span className="block">Let&apos;s Build</span>
            <span className="block">Something</span>
            <span className="block">Extraordinary.</span>
          </h2>

          <p className="font-serif italic text-[clamp(1.25rem,1rem_+_0.8vw,1.5rem)] leading-[1.35] text-text-base">
            Open to Software Development, AI, and Full-Stack Internship Opportunities.
          </p>

          {/* Direct Email */}
          <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2">
            <a
              href={`mailto:${directEmail}`}
              onClick={() => sound.playClick()}
              onMouseEnter={() => sound.playHover()}
              className="min-w-0 font-serif text-[clamp(1.5rem,1.1rem_+_1.2vw,2.25rem)] leading-[1.2] text-text-base transition-opacity hover:opacity-80 focus:outline-none focus-visible:ring-1 focus-visible:ring-accent-gold rounded-sm"
              style={{ overflowWrap: 'anywhere' }}
            >
              {directEmail}
            </a>
            <button
              type="button"
              onClick={copyEmailToClipboard}
              onMouseEnter={() => sound.playHover()}
              className="font-body text-sm text-text-muted-ed transition-colors hover:text-text-base focus:outline-none focus-visible:ring-1 focus-visible:ring-accent-gold rounded-sm"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={copiedEmail ? 'copied' : 'copy'}
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 4 }}
                  transition={{ duration: 0.15 }}
                >
                  {copiedEmail ? '✓ COPIED' : 'Copy'}
                </motion.span>
              </AnimatePresence>
            </button>
          </div>

          {/* Links */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <a
              href="https://www.linkedin.com/in/shivansh-raj-429733229/"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => sound.playClick()}
              onMouseEnter={() => sound.playHover()}
              className={LINK_CLASS}
            >
              LinkedIn <span aria-hidden="true">↗</span>
            </a>
            <a
              href="https://www.instagram.com/only.shivanshhh/"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => sound.playClick()}
              onMouseEnter={() => sound.playHover()}
              className={LINK_CLASS}
            >
              Instagram <span aria-hidden="true">↗</span>
            </a>
            <a
              href="https://github.com/itx-Shivansh"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => sound.playClick()}
              onMouseEnter={() => sound.playHover()}
              className={LINK_CLASS}
            >
              GitHub <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        {/* Right Column: Form */}
        <div className="w-full">
          {formSubmitted ? (
            <div className="space-y-3">
              <h3 className="font-body text-lg font-semibold text-text-base">Message sent</h3>
              <p className="max-w-[46ch] font-body text-sm leading-relaxed text-text-muted-ed">
                Thank you for reaching out. I&apos;ll get back to you directly at{' '}
                <span className="text-text-base">{formData.email}</span> soon.
              </p>
              <button
                type="button"
                onClick={() => {
                  setFormSubmitted(false)
                  setFormData({ name: '', email: '', message: '' })
                }}
                className="font-body text-sm text-text-muted-ed underline underline-offset-4 transition-colors hover:text-text-base focus:outline-none focus-visible:ring-1 focus-visible:ring-accent-gold rounded-sm"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-1">
                <h3 className="font-body text-lg font-semibold text-text-base">Send a message</h3>
                <p className="font-body text-sm text-text-muted-ed">
                  Send a message directly to Shivansh Raj
                </p>
              </div>

              {errorMessage && (
                <div className="rounded-md border border-red-500/40 bg-red-500/10 p-3 font-body text-sm text-red-400">
                  {errorMessage}
                </div>
              )}

              {/* Name Input */}
              <div className="space-y-1.5">
                <label htmlFor="name" className={LABEL_CLASS}>
                  Your Name
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Your Name"
                  className={FIELD_CLASS}
                />
              </div>

              {/* Email Input */}
              <div className="space-y-1.5">
                <label htmlFor="email" className={LABEL_CLASS}>
                  Email Address
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="name@domain.com"
                  className={FIELD_CLASS}
                />
              </div>

              {/* Message Input */}
              <div className="space-y-1.5">
                <label htmlFor="message" className={LABEL_CLASS}>
                  Message
                </label>
                <textarea
                  id="message"
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell me about your project, idea, or opportunity..."
                  className={`${FIELD_CLASS} resize-none`}
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                onMouseEnter={() => sound.playHover()}
                className="flex w-full items-center justify-center gap-2 rounded-md bg-accent-gold px-6 py-3.5 font-body text-[15px] font-semibold text-black tracking-normal transition-all hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold focus-visible:ring-offset-2 focus-visible:ring-offset-black disabled:opacity-50"
              >
                {isSubmitting ? (
                  <>
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-black border-t-transparent" />
                    <span>Sending…</span>
                  </>
                ) : (
                  <>
                    <span>Send message</span>
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </motion.div>
    </section>
  )
}
