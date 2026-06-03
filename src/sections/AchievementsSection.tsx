import { motion } from 'framer-motion'
import { Trophy, Users, Sparkles, Award } from 'lucide-react'
import { achievements } from '@/data/achievements'
import { SectionHeader } from '@/components/shared/SectionHeader'
import { staggerContainer, staggerItem } from '@/animations/motionVariants'
import { cn } from '@/lib/utils'

const typeIcons = {
  award: Trophy,
  event: Users,
  certification: Award,
} as const

export function AchievementsSection() {
  return (
    <section
      id="achievements"
      className="relative section-py bg-bg-secondary/50 overflow-hidden"
      aria-labelledby="achievements-heading"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeader
          label="Achievements"
          title="Milestones & recognition"
          description="A curated wall of awards, events, and certifications — each marking a step forward."
          align="center"
        />

        <motion.div
          id="achievements-heading"
          className="relative mx-auto max-w-4xl"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
        >
          {/* Award wall grid — non-card layout */}
          <div className="grid gap-px bg-white/[0.06] md:grid-cols-2">
            {achievements.map((item, index) => {
              const Icon =
                item.type === 'event' && item.id === 'createathon'
                  ? Sparkles
                  : typeIcons[item.type] ?? Trophy

              return (
                <motion.article
                  key={item.id}
                  variants={staggerItem}
                  className={cn(
                    'group relative bg-bg-primary p-8 md:p-10 transition-colors hover:bg-surface/80',
                    index === 0 && 'md:col-span-2 md:flex md:items-center md:gap-12'
                  )}
                >
                  <div
                    className={cn(
                      'mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.02] text-accent transition-colors group-hover:border-accent/30',
                      index === 0 && 'md:mb-0 md:shrink-0'
                    )}
                  >
                    <Icon className="h-5 w-5" aria-hidden />
                  </div>
                  <div>
                    <span className="text-xs font-medium text-accent">{item.year}</span>
                    <h3 className="mt-1 text-lg font-semibold text-white md:text-xl">
                      {item.title}
                    </h3>
                    <p className="text-sm text-text-secondary">{item.organization}</p>
                    <p className="mt-3 text-sm leading-relaxed text-text-secondary/90">
                      {item.description}
                    </p>
                  </div>
                  <div
                    className="absolute bottom-0 left-0 h-px w-0 bg-accent transition-all duration-500 group-hover:w-full"
                    aria-hidden
                  />
                </motion.article>
              )
            })}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
