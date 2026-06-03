import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { profile } from '@/data/profile'
import { useReducedMotion } from '@/hooks/useReducedMotion'

interface LoadingScreenProps {
  onComplete: () => void
}

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0)
  const [showProgress, setShowProgress] = useState(false)
  const [visible, setVisible] = useState(true)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (reducedMotion) {
      onComplete()
      return
    }

    const brandTimer = setTimeout(() => setShowProgress(true), 700)

    const interval = setInterval(() => {
      setProgress((prev) => {
        const next = Math.min(prev + 3 + Math.random() * 6, 100)
        if (next >= 100) {
          clearInterval(interval)
          setTimeout(() => setVisible(false), 400)
        }
        return next
      })
    }, 50)

    return () => {
      clearTimeout(brandTimer)
      clearInterval(interval)
    }
  }, [onComplete, reducedMotion])

  if (reducedMotion) return null

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-bg-primary"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            className="absolute h-[300px] w-[300px] rounded-full bg-accent/20 blur-[100px]"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            aria-hidden
          />

          <motion.div
            className="relative z-10 text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="mb-2 block text-xs font-medium uppercase tracking-[0.3em] text-accent">
              Portfolio
            </span>
            <h1 className="text-3xl font-semibold tracking-tight text-white md:text-4xl">
              {profile.name}
            </h1>
          </motion.div>

          {showProgress && (
            <motion.div
              className="relative z-10 mt-12 w-48"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <div className="h-px w-full overflow-hidden rounded-full bg-white/10">
                <motion.div
                  className="h-full bg-accent"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <p className="mt-3 text-center text-xs text-text-secondary tabular-nums">
                {Math.round(progress)}%
              </p>
            </motion.div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  )
}
