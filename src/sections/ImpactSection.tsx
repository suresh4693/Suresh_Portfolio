import { motion } from 'framer-motion'
import { metrics } from '@/data/metrics'
import { SectionHeader } from '@/components/shared/SectionHeader'
import { AnimatedCounter } from '@/components/shared/AnimatedCounter'
import { GlassCard } from '@/components/shared/GlassCard'
import { staggerContainer, staggerItem } from '@/animations/motionVariants'
import { cn } from '@/lib/utils'

export function ImpactSection() {
  return (
    <section
      id="impact"
      className="relative section-py bg-bg-secondary/50"
      aria-labelledby="impact-heading"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeader
          label="Impact"
          title="Numbers that tell the story"
          description="Quantified progress across competitive programming platforms and assessments."
        />

        <motion.div
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          id="impact-heading"
        >
          {metrics.map((metric) => (
            <motion.div key={metric.id} variants={staggerItem}>
              <GlassCard
                className={cn(
                  'group p-6 h-full',
                  metric.highlight && 'ring-1 ring-accent/30'
                )}
              >
                <div className="flex flex-col gap-3">
                  <AnimatedCounter
                    value={metric.value}
                    suffix={metric.suffix}
                    className={cn(
                      'text-3xl font-semibold tracking-tight text-white md:text-4xl',
                      metric.highlight && 'text-accent'
                    )}
                  />
                  <p className="text-sm font-medium text-white">{metric.label}</p>
                  <p className="text-xs leading-relaxed text-text-secondary">
                    {metric.description}
                  </p>
                </div>
                <div
                  className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/25 to-transparent"
                  aria-hidden
                />
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
