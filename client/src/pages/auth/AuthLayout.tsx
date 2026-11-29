import { useEffect } from 'react'
import { Link, useLocation, useOutlet } from 'react-router'
import { AnimatePresence, motion } from 'motion/react'
import { ChaiGlass } from '@/components/auth/ChaiGlass'
import { ChaiWords } from '@/components/auth/ChaiWords'
import { PourStream } from '@/components/auth/PourStream'
import { useGlassStore } from '@/store/useGlassStore'

// One vertical axis: wordmark and form threaded on the chai stream, glass at the foot
export default function AuthLayout() {
  const { pathname } = useLocation()
  const outlet = useOutlet()
  const reset = useGlassStore((s) => s.reset)

  useEffect(() => {
    reset()
  }, [pathname, reset])

  return (
    <div className="relative isolate flex min-h-svh flex-col items-center bg-paper px-5 text-decoction">
      <ChaiWords />
      {/* Wordmark, form and glass sit as one block in the vertical middle */}
      <main className="flex w-full flex-1 flex-col items-center justify-center pt-10">
        <Link
          to="/"
          lang="hi"
          className="font-signboard text-5xl leading-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-chai"
        >
          तलब
        </Link>

        {/* Paper-backed blocks let the stream show only in the gaps */}
        <div className="relative isolate mt-8 flex w-full max-w-[340px] flex-col items-center pb-8">
          <PourStream />
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={pathname}
              className="w-full"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, transition: { duration: 0.12 } }}
              transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
            >
              {outlet}
            </motion.div>
          </AnimatePresence>
        </div>

        <ChaiGlass />
      </main>

      <footer className="pt-10 pb-6 text-center">
        <p lang="hi" className="font-shayari text-[15px] leading-relaxed text-paper-ink">
          मैं कहाँ पीने से थकता हूँ,
          <br />
          शायद ये कटिंग थक गई होगी।
        </p>
      </footer>
    </div>
  )
}
