import { AnimatePresence } from 'motion/react'
import { useLocation, useOutlet } from 'react-router'
import { Navbar } from '@/components/Navbar'
import { PageTransition } from '@/components/PageTransition'
import { SmoothScroll } from '@/components/SmoothScroll'

// Root layout: navbar + animated page outlet
export default function App() {
  const location = useLocation()
  const outlet = useOutlet()

  return (
    <SmoothScroll>
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 sm:px-6">
        <AnimatePresence mode="wait">
          {/* key on pathname so each route animates in/out */}
          <PageTransition key={location.pathname}>{outlet}</PageTransition>
        </AnimatePresence>
      </main>
    </SmoothScroll>
  )
}
