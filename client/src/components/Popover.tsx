import { useEffect, useRef, useState, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { EASE_OUT } from '@/lib/motion'
import { cn } from '@/lib/utils'

type Props = {
  label: string
  buttonClassName?: string
  buttonContent: ReactNode
  /** end: hangs from the trigger's right edge; center: centred under it */
  align?: 'end' | 'center'
  onOpen?: () => void
  children: (close: () => void) => ReactNode
}

// Small anchored panel that scales in from its trigger; closes on outside click or Escape
export function Popover({ label, buttonClassName, buttonContent, align = 'end', onOpen, children }: Props) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const close = () => setOpen(false)

  useEffect(() => {
    if (!open) return
    const onDown = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('pointerdown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <span ref={ref} className="relative inline-block">
      <button
        type="button"
        aria-label={label}
        aria-expanded={open}
        aria-haspopup="dialog"
        className={buttonClassName}
        onClick={() => {
          if (!open) onOpen?.()
          setOpen(!open)
        }}
      >
        {buttonContent}
      </button>
      {/* Positioning wrapper stays static so Motion owns the inner transform */}
      <span className={cn('absolute top-full z-50 mt-2', align === 'end' ? 'right-0' : 'left-1/2 -translate-x-1/2')}>
        <AnimatePresence>
          {open && (
            <motion.div
              role="dialog"
              aria-label={label}
              initial={{ opacity: 0, scale: 0.96, y: -4 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98, transition: { duration: 0.12 } }}
              transition={{ duration: 0.18, ease: EASE_OUT }}
              style={{ transformOrigin: align === 'end' ? 'top right' : 'top center' }}
              className="rounded-[20px] border border-paper-edge bg-milk p-2 text-base font-normal shadow-[0_12px_32px_-12px_rgb(43_24_16/0.25)]"
            >
              {children(close)}
            </motion.div>
          )}
        </AnimatePresence>
      </span>
    </span>
  )
}
