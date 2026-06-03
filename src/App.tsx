import { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HomePage } from '@/pages/HomePage'
import { Navigation } from '@/components/layout/Navigation'
import { Footer } from '@/components/layout/Footer'
import { BackgroundEffects } from '@/components/layout/BackgroundEffects'
import { LoadingScreen } from '@/components/loading/LoadingScreen'
import { useLenis } from '@/hooks/useLenis'
import { seo, structuredData } from '@/data/seo'

function StructuredData() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  )
}

export default function App() {
  const [loaded, setLoaded] = useState(false)
  useLenis()

  const handleLoadComplete = useCallback(() => {
    setLoaded(true)
    document.title = seo.title
  }, [])

  return (
    <>
      <StructuredData />

      <AnimatePresence mode="wait">
        {!loaded && (
          <LoadingScreen key="loader" onComplete={handleLoadComplete} />
        )}
      </AnimatePresence>

      {loaded && (
        <motion.div
          className="relative min-h-screen bg-bg-primary text-white antialiased"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <BackgroundEffects />
          <Navigation />
          <HomePage />
          <Footer />
        </motion.div>
      )}
    </>
  )
}
