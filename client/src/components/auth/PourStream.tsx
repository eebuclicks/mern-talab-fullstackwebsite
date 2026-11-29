import { motion } from 'motion/react'
import { useGlassStore } from '@/store/useGlassStore'

// The thin chai stream running down the column behind the form.
// Each rise in the glass sends a pour of full-strength chai down it.
export function PourStream() {
  const pours = useGlassStore((s) => s.pours)

  return (
    <div aria-hidden className="pointer-events-none absolute inset-y-0 left-1/2 -z-10 w-[3px] -translate-x-1/2 overflow-hidden">
      <div className="absolute inset-0 bg-chai/40" />
      {pours > 0 && (
        <motion.span
          key={pours}
          className="absolute inset-x-0 top-0 h-1/5 rounded-full bg-chai"
          initial={{ y: '-100%' }}
          animate={{ y: '500%' }}
          transition={{ duration: 0.55, ease: [0.77, 0, 0.175, 1] }}
        />
      )}
    </div>
  )
}
