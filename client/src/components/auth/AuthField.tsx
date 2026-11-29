import { useEffect, useId, type InputHTMLAttributes, type ReactNode, type Ref } from 'react'
import { AnimatePresence, motion, useAnimate } from 'motion/react'
import { cn } from '@/lib/utils'

type Props = Omit<InputHTMLAttributes<HTMLInputElement>, 'placeholder'> & {
  label: string
  error?: string
  /** Bump to replay the shake */
  shakeKey?: number
  trailing?: ReactNode
  ref?: Ref<HTMLInputElement>
}

// Pill field: label sits inside and floats up on focus/fill
export function AuthField({ label, error, shakeKey = 0, trailing, id, className, ref, ...input }: Props) {
  const autoId = useId()
  const inputId = id ?? autoId
  const errorId = `${inputId}-error`
  const [scope, animate] = useAnimate()

  useEffect(() => {
    if (shakeKey && error) animate(scope.current, { x: [0, -6, 6, -3, 3, 0] }, { duration: 0.35 })
    // Only replay on a new shake, not when the message text changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shakeKey])

  return (
    <div ref={scope}>
      <div className="relative">
        <input
          ref={ref}
          id={inputId}
          aria-invalid={!!error}
          aria-describedby={error ? errorId : undefined}
          className={cn(
            'peer h-11 w-full rounded-full border bg-milk px-5 pt-4 pb-1 text-[15px] text-decoction caret-decoction outline-none',
            'transition-[border-color,box-shadow] duration-150 ease-(--ease-out) focus:border-decoction focus:shadow-[0_0_0_4px_rgb(197_143_90/0.35)]',
            error ? 'border-clay' : 'border-paper-edge',
            trailing && 'pr-20',
            className,
          )}
          {...input}
          // A blank placeholder lets CSS know when the field is filled
          placeholder=" "
        />
        <label
          htmlFor={inputId}
          className={cn(
            'pointer-events-none absolute top-1/2 left-5 origin-left -translate-y-1/2 text-[13px] text-paper-ink/60 transition-transform duration-150 ease-(--ease-out)',
            'peer-focus:-translate-y-[110%] peer-focus:scale-[0.85]',
            'peer-[:not(:placeholder-shown)]:-translate-y-[110%] peer-[:not(:placeholder-shown)]:scale-[0.85]',
          )}
        >
          {label}
        </label>
        {trailing && <div className="absolute inset-y-0 right-2 flex items-center">{trailing}</div>}
      </div>
      <AnimatePresence initial={false}>
        {error && (
          <motion.p
            id={errorId}
            role="alert"
            className="overflow-hidden bg-paper px-5 text-left text-[13px] text-clay"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto', marginTop: 6 }}
            exit={{ opacity: 0, height: 0, marginTop: 0 }}
            transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}

export function PasswordToggle({ shown, onToggle }: { shown: boolean; onToggle: () => void }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      // Keep focus in the input so the glass stays frosted/clear correctly
      onMouseDown={(e) => e.preventDefault()}
      aria-label={shown ? 'Hide password' : 'Show password'}
      aria-pressed={shown}
      className="rounded-full px-2.5 py-0.5 text-xs text-paper-ink transition-colors hover:bg-paper-edge/40 focus-visible:outline-2 focus-visible:outline-chai"
    >
      {shown ? 'Hide' : 'Show'}
    </button>
  )
}

// Primary and secondary buttons: press scales to 0.97 (instant feedback)
export const primaryButton =
  'relative flex h-11 w-full items-center justify-center gap-3 rounded-full bg-decoction px-5 text-[15px] font-medium text-milk transition-[transform,background-color] duration-150 ease-(--ease-out) hover:bg-black active:scale-[0.97] disabled:cursor-wait focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-chai'

export const secondaryButton =
  'inline-flex h-8 items-center justify-center rounded-full border border-paper-edge bg-milk px-3.5 text-[13px] font-medium text-decoction transition-[transform,border-color] duration-150 ease-(--ease-out) hover:border-decoction active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-chai'
