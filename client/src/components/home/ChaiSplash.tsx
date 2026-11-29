import { useEffect, useRef } from 'react'
import { motion, useAnimate } from 'motion/react'
import splash from '@/assets/chai-splash.webp'

type Props = {
  /** Bumps whenever a blank is filled: the splash ripples */
  pulse: number
  /** True right after a break is called: the splash swells */
  burst: boolean
}

// A chai splash behind the hero sentence, drifting gently like liquid in motion
export function ChaiSplash({ pulse, burst }: Props) {
  const [scope, animate] = useAnimate()
  const first = useRef(true)

  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    animate(scope.current, { scale: [1, 1.04, 1] }, { duration: 0.5, ease: [0.23, 1, 0.32, 1] })
  }, [pulse, animate, scope])

  return (
    <div aria-hidden className="pointer-events-none absolute inset-x-[-10%] inset-y-[-45%] -z-10 select-none">
      {/* Idle drift */}
      <motion.div
        className="h-full w-full"
        animate={{ y: [0, -6, 0], rotate: [0, -1.2, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
      >
        {/* Swell on a called break */}
        <motion.div
          className="h-full w-full"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: burst ? 1.07 : 1 }}
          transition={{ type: 'spring', duration: 0.6, bounce: 0.3 }}
        >
          {/* Ripple when a blank is filled */}
          <img ref={scope} src={splash} alt="" draggable={false} className="h-full w-full object-contain opacity-55" />
        </motion.div>
      </motion.div>
    </div>
  )
}
