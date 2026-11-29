import { useEffect } from 'react'
import { useAnimate } from 'motion/react'
import { Glass } from '@/components/Glass'
import { useGlassStore } from '@/store/useGlassStore'

const CAPTIONS = { empty: 'Just a sip', filling: 'Pouring…', full: "Chai's ready" }
// Always a little chai at the bottom so the glass never reads as blank
const BASE = 0.14

// The auth pages' glass: fills with form completion, frosts on password, sloshes on error
export function ChaiGlass() {
  const { level, fogged, success, spills } = useGlassStore()
  const [scope, animate] = useAnimate()
  const caption = level === 0 ? CAPTIONS.empty : level < 1 ? CAPTIONS.filling : CAPTIONS.full

  useEffect(() => {
    if (spills) animate(scope.current, { rotate: [0, -7, 6, -3, 0] }, { duration: 0.45, ease: 'easeInOut' })
  }, [spills, animate, scope])

  return (
    <figure className="flex flex-col items-center gap-2">
      <div ref={scope} style={{ transformOrigin: '50% 100%' }}>
        {/* Wait for the pour to reach the glass before the level rises */}
        <Glass level={BASE + level * (1 - BASE)} fogged={fogged} steaming={success} delay={0.4} className="h-[112px] w-[64px]" />
      </div>
      <figcaption className="text-xs text-paper-ink" aria-live="polite">
        {caption}
      </figcaption>
    </figure>
  )
}
