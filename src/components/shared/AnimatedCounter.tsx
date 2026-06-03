import { useEffect, useRef, useState } from 'react'
import { useInView, motion } from 'framer-motion'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { formatNumber } from '@/lib/utils'

interface AnimatedCounterProps {
  value: number
  suffix?: string
  duration?: number
  className?: string
}

export function AnimatedCounter({
  value,
  suffix = '',
  duration = 2,
  className,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })
  const reducedMotion = useReducedMotion()
  const [display, setDisplay] = useState(reducedMotion ? value : 0)

  useEffect(() => {
    if (!isInView) return
    if (reducedMotion) {
      setDisplay(value)
      return
    }

    let start: number | null = null
    let frame: number

    const step = (timestamp: number) => {
      if (!start) start = timestamp
      const progress = Math.min((timestamp - start) / (duration * 1000), 1)
      const eased = 1 - Math.pow(1 - progress, 4)
      setDisplay(Math.floor(eased * value))
      if (progress < 1) frame = requestAnimationFrame(step)
    }

    frame = requestAnimationFrame(step)
    return () => cancelAnimationFrame(frame)
  }, [isInView, value, duration, reducedMotion])

  return (
    <motion.span ref={ref} className={className}>
      {formatNumber(display)}
      {suffix}
    </motion.span>
  )
}
