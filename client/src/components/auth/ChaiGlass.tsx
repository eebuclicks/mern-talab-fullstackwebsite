import { useEffect, useId } from 'react'
import { motion, useAnimate } from 'motion/react'
import { useGlassStore } from '@/store/useGlassStore'

// Cutting-chai glass: tapered tumbler, liquid line carries form completion
const OUTER = 'M6 4 H90 L80 116 Q79 120 74 120 H22 Q17 120 16 116 Z'
const INNER = 'M9 7 H87 L77.6 113 Q76.8 117 72 117 H24 Q19.2 117 18.4 113 Z'
const LIQUID_TOP = 9
const LIQUID_BOTTOM = 117
// Wide sine strip; sliding it one period (32) loops seamlessly
const WAVE =
  'M-64 0 Q-56 -3 -48 0 ' + Array.from({ length: 14 }, (_, i) => `T${-32 + i * 16} 0`).join(' ') + ' V140 H-64 Z'

const CAPTIONS = { empty: 'Just a sip', filling: 'Pouring…', full: "Chai's ready" }
// Always a little chai at the bottom so the glass never reads as blank
const BASE = 0.14

export function ChaiGlass() {
  const { level, fogged, success, spills } = useGlassStore()
  const clipId = `glass-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
  const [scope, animate] = useAnimate()
  const surface = LIQUID_BOTTOM - (BASE + level * (1 - BASE)) * (LIQUID_BOTTOM - LIQUID_TOP)
  const caption = level === 0 ? CAPTIONS.empty : level < 1 ? CAPTIONS.filling : CAPTIONS.full

  // Slosh on a failed submit
  useEffect(() => {
    if (spills) animate(scope.current, { rotate: [0, -7, 6, -3, 0] }, { duration: 0.45, ease: 'easeInOut' })
  }, [spills, animate, scope])

  return (
    <figure className="flex flex-col items-center gap-2">
      <svg ref={scope} viewBox="0 -44 96 168" className="h-[112px] w-[64px] overflow-visible" style={{ transformOrigin: '50% 100%' }} aria-hidden>
        <defs>
          <clipPath id={clipId}>
            <path d={INNER} />
          </clipPath>
        </defs>

        {success &&
          [0, 1, 2].map((i) => (
            <motion.path
              key={i}
              d="M0 0 C -5 -9, 5 -18, 0 -27 C -5 -36, 5 -44, 0 -50"
              transform={`translate(${32 + i * 16} 0)`}
              fill="none"
              stroke="#565a57"
              strokeOpacity="0.45"
              strokeWidth="2"
              strokeLinecap="round"
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: [0, 1, 0], y: [4, -10] }}
              transition={{ duration: 2.2, repeat: Infinity, delay: i * 0.6, ease: 'easeOut' }}
            />
          ))}

        <path d={OUTER} fill="#fffdf8" fillOpacity="0.6" stroke="#2b1810" strokeWidth="1.5" strokeLinejoin="round" />
        <g clipPath={`url(#${clipId})`}>
          <motion.g
            initial={false}
            animate={{ y: surface }}
            // Wait for the pour to reach the glass before the level rises
            transition={{ type: 'spring', duration: 0.7, bounce: 0.25, delay: 0.4 }}
          >
            <motion.path
              d={WAVE}
              fill="#c58f5a"
              animate={{ x: [0, 32] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: 'linear' }}
            />
          </motion.g>
          {/* Frost: the glass looks away while you type a hidden password */}
          <motion.rect
            x="0"
            y="0"
            width="96"
            height="124"
            fill="#fffdf8"
            initial={false}
            animate={{ opacity: fogged ? 0.88 : 0 }}
            transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
          />
        </g>
        <path d="M6 4 H90" stroke="#2b1810" strokeWidth="2" strokeLinecap="round" />
      </svg>
      <figcaption className="text-xs text-paper-ink" aria-live="polite">
        {caption}
      </figcaption>
    </figure>
  )
}
