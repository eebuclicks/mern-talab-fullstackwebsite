import { AnimatePresence } from 'motion/react'
import { useLocation, useOutlet } from 'react-router'
import { ChaiWords } from '@/components/auth/ChaiWords'
import { PageTransition } from '@/components/PageTransition'
import { SmoothScroll } from '@/components/SmoothScroll'
import { TopBar } from '@/components/TopBar'

// Signed-in shell: top bar + animated page outlet on warm paper
export default function App() {
  const location = useLocation()
  const outlet = useOutlet()

  return (
    <SmoothScroll>
      <div className="relative isolate min-h-svh bg-paper text-decoction">
        <ChaiWords />
        <TopBar />
        <main className="mx-auto max-w-6xl px-4 sm:px-6">
          <AnimatePresence mode="wait">
            {/* key on pathname so each route animates in/out */}
            <PageTransition key={location.pathname}>{outlet}</PageTransition>
          </AnimatePresence>
        </main>
      </div>
    </SmoothScroll>
  )
}
