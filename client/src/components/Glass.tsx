import { useId } from 'react'
import { motion } from 'motion/react'
import { EASE_OUT } from '@/lib/motion'

// Cutting-chai glass: tapered tumbler whose liquid line carries a 0..1 level
const OUTER = 'M6 4 H90 L80 116 Q79 120 74 120 H22 Q17 120 16 116 Z'
const INNER = 'M9 7 H87 L77.6 113 Q76.8 117 72 117 H24 Q19.2 117 18.4 113 Z'
const LIQUID_TOP = 9
const LIQUID_BOTTOM = 117
// Wide sine strip; sliding it one period (32) loops seamlessly
const WAVE =
  'M-64 0 Q-56 -3 -48 0 ' + Array.from({ length: 14 }, (_, i) => `T${-32 + i * 16} 0`).join(' ') + ' V140 H-64 Z'

type Props = {
  level: number
  fogged?: boolean
  steaming?: boolean
  /** Seconds to wait before the level moves (lets a pour land first) */
  delay?: number
  className?: string
}

export function Glass({ level, fogged = false, steaming = false, delay = 0, className }: Props) {
  const clipId = `glass-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
  const surface = LIQUID_BOTTOM - Math.min(1, Math.max(0, level)) * (LIQUID_BOTTOM - LIQUID_TOP)

  return (
    <svg viewBox="0 -44 96 168" className={className} overflow="visible" aria-hidden>
      <defs>
        <clipPath id={clipId}>
          <path d={INNER} />
        </clipPath>
      </defs>

      {steaming &&
        [0, 1, 2].map((i) => (
          // Offset on a plain <g>: Motion's y would overwrite a transform attribute
          <g key={i} transform={`translate(${32 + i * 16} 0)`}>
            <motion.path
              d="M0 0 C -5 -9, 5 -18, 0 -27 C -5 -36, 5 -44, 0 -50"
              fill="none"
              stroke="#6b5a4c"
              strokeOpacity="0.45"
              strokeWidth="2"
              strokeLinecap="round"
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: [0, 1, 0], y: [4, -10] }}
              transition={{ duration: 2.2, repeat: Infinity, delay: i * 0.6, ease: 'easeOut' }}
            />
          </g>
        ))}

      <path d={OUTER} fill="#fffdf8" fillOpacity="0.7" stroke="#2b1810" strokeWidth="1.5" strokeLinejoin="round" />
      <g clipPath={`url(#${clipId})`}>
        <motion.g
          initial={false}
          animate={{ y: surface }}
          transition={{ type: 'spring', duration: 0.7, bounce: 0.25, delay }}
        >
          <motion.path
            d={WAVE}
            fill="#c58f5a"
            animate={{ x: [0, 32] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'linear' }}
          />
        </motion.g>
        <motion.rect
          x="0"
          y="0"
          width="96"
          height="124"
          fill="#fffdf8"
          initial={false}
          animate={{ opacity: fogged ? 0.88 : 0 }}
          transition={{ duration: 0.2, ease: EASE_OUT }}
        />
      </g>
      <path d="M6 4 H90" stroke="#2b1810" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}
