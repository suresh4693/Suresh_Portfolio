import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { profile } from '@/data/profile'
import { timeline } from '@/data/timeline'
import { SectionHeader } from '@/components/shared/SectionHeader'
import { staggerContainer, staggerItem } from '@/animations/motionVariants'
import { initTextReveal } from '@/animations/gsapScroll'
import { useElementHeight } from '@/hooks/useElementHeight'
import { cn } from '@/lib/utils'

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const educationRef = useRef<HTMLDivElement>(null)
  const educationHeight = useElementHeight(educationRef)

  useEffect(() => {
    initTextReveal('[data-about-reveal]')
  }, [])

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative section-py"
      aria-labelledby="about-heading"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeader
          label="About"
          title="Engineering with intent"
          description="A journey through education, internships, and relentless problem-solving — shaped by curiosity and craft."
        />

        <motion.div
          className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-surface/60 backdrop-blur-xl"
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <div
            className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-b from-white/[0.04] to-transparent"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"
            aria-hidden
          />

          <div className="relative grid gap-6 p-5 md:gap-8 md:p-8 lg:grid-cols-[1fr_1.4fr] lg:items-start lg:p-10">
            {/* Education — defines height for timeline */}
            <motion.div
              ref={educationRef}
              className="rounded-xl border border-white/[0.06] bg-bg-primary/40 p-5 md:p-6"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <span className="text-xs font-medium uppercase tracking-[0.2em] text-accent">
                Education
              </span>
              <h3
                id="about-heading"
                data-about-reveal
                className="mt-4 text-xl font-semibold tracking-tight text-white md:text-2xl"
              >
                {profile.education.degree}
              </h3>
              <p className="mt-3 text-sm text-text-secondary md:text-base">
                {profile.education.institution}
              </p>
              <div className="mt-6 inline-flex items-baseline gap-2 rounded-xl border border-white/[0.08] bg-surface px-5 py-3">
                <span className="text-3xl font-semibold text-white md:text-4xl">
                  {profile.education.cgpa}
                </span>
                <span className="text-sm text-text-secondary">CGPA</span>
              </div>
              <p className="mt-6 text-sm leading-relaxed text-text-secondary">
                Building a foundation in artificial intelligence, data pipelines,
                and full stack systems — translating theory into production-ready
                experiences.
              </p>
            </motion.div>

            {/* Timeline — same height as education, scroll inside */}
            <div
              className="relative overflow-hidden rounded-xl border border-white/[0.06] bg-bg-primary/40"
              style={{
                height: educationHeight ? `${educationHeight}px` : undefined,
              }}
            >
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-10 bg-gradient-to-t from-bg-primary/95 to-transparent"
                aria-hidden
              />

              <div
                className="about-box-scroll h-full overflow-y-scroll overscroll-contain p-5 md:p-6 [scrollbar-gutter:stable]"
                tabIndex={0}
                role="region"
                aria-label="Experience timeline"
              >
                <motion.ol
                  className="relative space-y-0"
                  variants={staggerContainer}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-60px' }}
                >
                  <div
                    className="absolute left-[11px] top-2 bottom-2 w-px bg-gradient-to-b from-accent/60 via-white/10 to-transparent"
                    aria-hidden
                  />
                  {timeline.map((item, index) => (
                    <motion.li
                      key={item.id}
                      variants={staggerItem}
                      className={cn(
                        'relative pl-10 pb-8 last:pb-0',
                        index === 0 && 'pt-0'
                      )}
                    >
                      <span
                        className="absolute left-0 top-1.5 flex h-6 w-6 items-center justify-center rounded-full border border-accent/40 bg-surface"
                        aria-hidden
                      >
                        <span className="h-2 w-2 rounded-full bg-accent" />
                      </span>
                      <span className="text-xs font-medium text-accent">{item.year}</span>
                      <h4 className="mt-1 text-base font-medium text-white md:text-lg">
                        {item.title}
                      </h4>
                      <p className="text-sm text-text-secondary">{item.organization}</p>
                      <p className="mt-2 text-sm leading-relaxed text-text-secondary/90">
                        {item.description}
                      </p>
                      <ul className="mt-3 flex flex-wrap gap-2">
                        {item.tags.map((tag) => (
                          <li
                            key={tag}
                            className="rounded-full border border-white/[0.06] bg-white/[0.02] px-2.5 py-0.5 text-xs text-text-secondary"
                          >
                            {tag}
                          </li>
                        ))}
                      </ul>
                    </motion.li>
                  ))}
                </motion.ol>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
