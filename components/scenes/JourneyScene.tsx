'use client'

import Image from 'next/image'
import { motion, useReducedMotion } from 'motion/react'
import { educationHistory } from '@/content/journey'

export default function JourneyScene() {
  const prefersReduced = useReducedMotion()

  return (
    <section id="journey" className="relative w-full scroll-mt-20">
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: prefersReduced ? 0 : 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="space-y-12"
      >
        {/* ── Heading ─────────────────────────────────────────────────── */}
        <h2 className="font-display font-extrabold text-[clamp(2rem,1.2rem_+_2.2vw,2.75rem)] tracking-[-0.01em] leading-[1.1] text-text-base">
          About Me
        </h2>

        {/* ── Portrait & Bio ──────────────────────────────────────────── */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          <Image
            src="/images/shivansh.jpg"
            alt="Shivansh Raj"
            width={400}
            height={500}
            priority
            sizes="(max-width: 767px) 256px, 200px"
            className="aspect-[4/5] h-auto w-full max-w-[16rem] self-start rounded-lg border border-white/10 object-cover md:max-w-none"
          />

          <div className="space-y-5 md:col-span-2">
            <p className="font-serif italic text-[clamp(1.5rem,1.1rem_+_1vw,1.875rem)] leading-[1.25] text-text-base">
              Engineering student. Problem solver. Builder. Lifelong learner.
            </p>

            <div className="max-w-[62ch] space-y-5 text-base leading-[1.7] text-text-base opacity-85">
              <p>
                I&apos;m an engineering student at Delhi Technological University, passionate about building intelligent software, AI-powered applications, and immersive digital experiences that solve real-world problems.
              </p>
              <p>
                I love turning ideas into impactful products and constantly exploring new technologies to grow as a developer and create meaningful impact.
              </p>
            </div>
          </div>
        </div>

        {/* ── Quote ───────────────────────────────────────────────────── */}
        <figure className="border-t border-[color:var(--color-rule)] pt-6">
          <blockquote className="font-serif italic text-2xl leading-[1.4] text-text-base">
            Code is not just what I write, it&apos;s how I solve problems, create impact and make ideas real.
          </blockquote>
          <figcaption className="mt-3 font-body text-sm text-text-muted-ed">
            &mdash; Shivansh Raj
          </figcaption>
        </figure>

        {/* ── Education ───────────────────────────────────────────────── */}
        <div>
          <h3 className="font-body text-lg font-semibold text-text-base">Education</h3>

          <ol className="mt-6">
            {educationHistory.map((item) => (
              <li
                key={item.id}
                className="grid grid-cols-1 gap-x-6 gap-y-1 border-t border-[color:var(--color-rule)] py-5 sm:grid-cols-[9rem_1fr]"
              >
                <span className="font-mono text-xs text-text-muted-ed">{item.period}</span>
                <div className="space-y-1">
                  <p className="font-body text-base font-semibold text-text-base">
                    {item.institution}
                  </p>
                  <p className="text-sm text-text-muted-ed">{item.degree}</p>
                  {item.specialization && (
                    <p className="text-sm text-text-muted-ed">{item.specialization}</p>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </motion.div>
    </section>
  )
}
