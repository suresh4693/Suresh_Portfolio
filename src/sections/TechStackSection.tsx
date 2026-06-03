import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { skillCategories } from '@/data/skills'
import { SectionHeader } from '@/components/shared/SectionHeader'
import { cn } from '@/lib/utils'

export function TechStackSection() {
  const [activeId, setActiveId] = useState<string>(skillCategories[0].id)
  const active = skillCategories.find((c) => c.id === activeId) ?? skillCategories[0]

  return (
    <section
      id="stack"
      className="relative section-py"
      aria-labelledby="stack-heading"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeader
          label="Tech Stack"
          title="Skills in motion"
          description="Interactive clusters organized by domain — hover to explore proficiency levels."
        />

        <div
          id="stack-heading"
          className="grid gap-8 lg:grid-cols-[280px_1fr]"
        >
          <nav aria-label="Skill categories" className="flex flex-row flex-wrap gap-2 lg:flex-col">
            {skillCategories.map((category) => (
              <button
                key={category.id}
                type="button"
                onClick={() => setActiveId(category.id)}
                className={cn(
                  'rounded-full border px-4 py-2 text-left text-sm transition-all duration-300',
                  activeId === category.id
                    ? 'border-accent/50 bg-accent/10 text-white'
                    : 'border-white/[0.06] text-text-secondary hover:border-white/15 hover:text-white'
                )}
                aria-pressed={activeId === category.id}
              >
                {category.label}
              </button>
            ))}
          </nav>

          <div className="relative min-h-[320px] rounded-2xl border border-white/[0.06] bg-surface/50 p-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.35 }}
                className="grid gap-6 sm:grid-cols-2"
              >
                {active.skills.map((skill, i) => (
                  <motion.div
                    key={skill.name}
                    className="group"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-white group-hover:text-accent transition-colors">
                        {skill.name}
                      </span>
                      <span className="text-xs text-text-secondary tabular-nums">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="h-1 overflow-hidden rounded-full bg-white/[0.06]">
                      <motion.div
                        className="h-full rounded-full bg-gradient-to-r from-accent to-accent-hover"
                        initial={{ width: 0 }}
                        animate={{ width: `${skill.level}%` }}
                        transition={{ duration: 0.8, delay: 0.1 + i * 0.05, ease: [0.22, 1, 0.36, 1] }}
                      />
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>

            {/* Decorative skill cluster nodes */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl" aria-hidden>
              {[...Array(6)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute h-2 w-2 rounded-full bg-accent/20"
                  style={{
                    top: `${20 + (i * 13) % 60}%`,
                    left: `${10 + (i * 17) % 80}%`,
                  }}
                  animate={{
                    opacity: [0.2, 0.5, 0.2],
                    scale: [1, 1.3, 1],
                  }}
                  transition={{
                    duration: 3 + i * 0.5,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
