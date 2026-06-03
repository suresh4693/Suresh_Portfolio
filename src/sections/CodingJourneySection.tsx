import { motion } from 'framer-motion'
import {
  codingPlatforms,
  codingEcosystemCenter,
  platformCrossLinks,
} from '@/data/codingPlatforms'
import { SectionHeader } from '@/components/shared/SectionHeader'
import { cn } from '@/lib/utils'

export function CodingJourneySection() {
  return (
    <section
      id="journey"
      className="relative overflow-hidden py-12 md:py-16"
      aria-labelledby="journey-heading"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeader
          label="Coding Journey"
          title="An interconnected ecosystem"
          description="Platforms, contests, and achievements woven into a single practice graph."
          className="mb-6 md:mb-8"
        />

        <div
          id="journey-heading"
          className="relative mx-auto aspect-[4/3] w-full max-w-2xl md:max-w-3xl"
        >
          {/* X-shaped connection lines */}
          <svg
            className="absolute inset-0 h-full w-full"
            viewBox="0 0 100 100"
            preserveAspectRatio="xMidYMid meet"
            aria-hidden
          >
            {platformCrossLinks.map((link, i) => (
              <motion.line
                key={`cross-${i}`}
                x1={link.x1}
                y1={link.y1}
                x2={link.x2}
                y2={link.y2}
                stroke="rgba(124,58,237,0.35)"
                strokeWidth="0.35"
                strokeDasharray="1.5 1"
                initial={{ pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.15 }}
              />
            ))}
            {codingPlatforms.map((platform) => (
              <motion.line
                key={`spoke-${platform.id}`}
                x1="50"
                y1="50"
                x2={platform.position.x}
                y2={platform.position.y}
                stroke="rgba(124,58,237,0.2)"
                strokeWidth="0.25"
                initial={{ pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.35 }}
              />
            ))}
          </svg>

          {/* Center hub */}
          <motion.div
            className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2"
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex h-32 w-32 flex-col items-center justify-center rounded-full border border-accent/30 bg-surface/80 p-4 text-center backdrop-blur-xl md:h-40 md:w-40">
              <span className="text-sm font-semibold text-white">
                {codingEcosystemCenter.label}
              </span>
              <span className="mt-1 text-[10px] leading-tight text-text-secondary md:text-xs">
                {codingEcosystemCenter.sublabel}
              </span>
            </div>
          </motion.div>

          {/* Platform nodes */}
          {codingPlatforms.map((platform, i) => (
            <motion.div
              key={platform.id}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{
                left: `${platform.position.x}%`,
                top: `${platform.position.y}%`,
              }}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
            >
              <motion.div
                className="group cursor-default"
                whileHover={{ scale: 1.05 }}
              >
                <div
                  className={cn(
                    'relative rounded-2xl border border-white/[0.08] bg-surface/90 p-4 backdrop-blur-xl',
                    'min-w-[140px] transition-colors hover:border-white/[0.15]'
                  )}
                >
                  <div
                    className="mb-2 h-1 w-8 rounded-full"
                    style={{ backgroundColor: platform.color }}
                  />
                  <h4 className="text-sm font-semibold text-white">{platform.name}</h4>
                  <dl className="mt-2 space-y-1">
                    <div className="flex justify-between gap-4 text-[10px] md:text-xs">
                      <dt className="text-text-secondary">Problems</dt>
                      <dd className="font-medium text-white">{platform.stats.problems}</dd>
                    </div>
                    <div className="flex justify-between gap-4 text-[10px] md:text-xs">
                      <dt className="text-text-secondary">Rating</dt>
                      <dd className="text-text-secondary">{platform.stats.rating}</dd>
                    </div>
                  </dl>
                  <p className="mt-2 text-[10px] text-accent opacity-0 transition-opacity group-hover:opacity-100">
                    {platform.stats.rank}
                  </p>
                </div>
                <motion.div
                  className="absolute -inset-2 -z-10 rounded-3xl opacity-0 blur-xl transition-opacity group-hover:opacity-100"
                  style={{ backgroundColor: `${platform.color}15` }}
                />
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
