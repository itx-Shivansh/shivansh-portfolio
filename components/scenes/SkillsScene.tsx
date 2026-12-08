'use client'

import { motion, useReducedMotion } from 'motion/react'
import { skillGroups } from '@/content/skills'

export default function SkillsScene() {
  const prefersReduced = useReducedMotion()

  return (
    <section id="skills" className="relative w-full scroll-mt-20">
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: prefersReduced ? 0 : 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="space-y-12"
      >
        <div className="space-y-4">
          <h2 className="font-display font-extrabold text-[clamp(2rem,1.2rem_+_2.2vw,2.75rem)] tracking-[-0.01em] leading-[1.1] text-text-base">
            Skills &amp; Competencies
          </h2>
          <p className="max-w-[62ch] text-base leading-[1.7] text-text-base opacity-85">
            A curated overview of my technical expertise across different domains and technologies.
          </p>
        </div>

        <dl className="w-full">
          {skillGroups.map((group) => (
            <div
              key={group.category}
              className="grid grid-cols-1 gap-x-8 gap-y-2 border-t border-[color:var(--color-rule)] py-5 md:grid-cols-[28%_1fr]"
            >
              <dt className="font-body text-[15px] font-semibold text-text-base">
                {group.category}
              </dt>
              <dd className="font-body text-[15px] leading-[1.6] text-text-base opacity-85">
                {group.skills.map((skill) => skill.name).join(' · ')}
              </dd>
            </div>
          ))}
        </dl>
      </motion.div>
    </section>
  )
}
