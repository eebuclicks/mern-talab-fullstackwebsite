import { AnimatePresence, motion } from 'motion/react'
import { Popover } from '@/components/Popover'
import { EASE_OUT } from '@/lib/motion'
import { cn } from '@/lib/utils'

type Props = {
  label: string
  placeholder: string
  value: string | null
  options: readonly string[]
  onChange: (value: string) => void
}

// A blank in the sentence: a pill that opens a short list of choices
export function PillPicker({ label, placeholder, value, options, onChange }: Props) {
  return (
    <Popover
      label={label}
      align="center"
      buttonClassName={cn(
        'mx-1 inline-flex h-[1.5em] items-center overflow-hidden rounded-full border px-[0.6em] align-middle transition-[transform,border-color,background-color] duration-150 ease-(--ease-out) active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-chai',
        value ? 'border-decoction bg-milk' : 'border-dashed border-chai bg-chai/10 hover:bg-chai/20',
      )}
      buttonContent={
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={value ?? 'empty'}
            className={cn('whitespace-nowrap', !value && 'text-chai-600')}
            initial={{ opacity: 0, y: 10, filter: 'blur(4px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -10, filter: 'blur(4px)' }}
            transition={{ duration: 0.22, ease: EASE_OUT }}
          >
            {value ?? placeholder}
          </motion.span>
        </AnimatePresence>
      }
    >
      {(close) => (
        <ul className="flex w-max flex-col gap-1">
          {options.map((opt) => (
            <li key={opt}>
              <button
                type="button"
                aria-pressed={opt === value}
                onClick={() => {
                  onChange(opt)
                  close()
                }}
                className={cn(
                  'w-full rounded-full px-4 py-2 text-left text-[15px] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-chai',
                  opt === value ? 'bg-decoction text-milk' : 'hover:bg-paper',
                )}
              >
                {opt}
              </button>
            </li>
          ))}
        </ul>
      )}
    </Popover>
  )
}
