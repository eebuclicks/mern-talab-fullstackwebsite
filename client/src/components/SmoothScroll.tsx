import { useEffect, type ReactNode } from 'react'
import Lenis from 'lenis'

// Wraps the app in Lenis for buttery inertia scrolling
export function SmoothScroll({ children }: { children: ReactNode }) {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lenis = new Lenis({ autoRaf: true, lerp: 0.1 })
    return () => lenis.destroy()
  }, [])

  return <>{children}</>
}
