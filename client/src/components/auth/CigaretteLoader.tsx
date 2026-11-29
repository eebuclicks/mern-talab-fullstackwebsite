import { motion } from 'motion/react'

const BURN = { duration: 2.4, repeat: Infinity, ease: 'linear' } as const

// Loading indicator: a sutta burning down from the tip toward the filter
export function CigaretteLoader() {
  return (
    <svg viewBox="0 0 80 12" className="h-3 w-20" aria-hidden>
      <rect x="0" y="2" width="16" height="8" rx="2" fill="#d9a05b" />
      <motion.rect x="16" y="2" height="8" fill="#f5efe6" initial={{ width: 56 }} animate={{ width: [56, 12] }} transition={BURN} />
      <motion.rect
        y="2"
        width="4"
        height="8"
        rx="1.5"
        fill="#ff6b2c"
        initial={{ x: 72 }}
        animate={{ x: [72, 28], opacity: [1, 0.7, 1, 0.8, 1] }}
        transition={BURN}
      />
    </svg>
  )
}
