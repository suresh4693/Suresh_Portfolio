import { motion } from 'framer-motion'
import { fadeInUp } from '@/animations/motionVariants'
import { cn } from '@/lib/utils'

interface SectionHeaderProps {
  label: string
  title?: string
  description?: string
  className?: string
  align?: 'left' | 'center'
  labelOnly?: boolean
}

export function SectionHeader({
  label,
  title,
  description,
  className,
  align = 'left',
  labelOnly = false,
}: SectionHeaderProps) {
  return (
    <motion.header
      className={cn(
        'mb-10 md:mb-12',
        align === 'center' && 'text-center mx-auto max-w-2xl',
        className
      )}
      variants={fadeInUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-100px' }}
    >
      <span className="mb-4 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-accent">
        <span className="h-px w-8 bg-accent/60" aria-hidden />
        {label}
      </span>
      {!labelOnly && title && (
        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white md:text-4xl lg:text-5xl">
          {title}
        </h2>
      )}
      {description && (
        <p className="mt-4 max-w-xl text-base leading-relaxed text-text-secondary md:text-lg">
          {description}
        </p>
      )}
    </motion.header>
  )
}
