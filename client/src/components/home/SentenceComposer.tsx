import { useState } from 'react'
import { ChaiSplash } from '@/components/home/ChaiSplash'
import { PillPicker } from '@/components/home/PillPicker'
import { cn } from '@/lib/utils'
import { PLACES, WHENS, useBreaksStore } from '@/store/useBreaksStore'
import { useAuthStore } from '@/store/useAuthStore'

const WHEN_LABELS = WHENS.map((w) => w.label)

// "Chai at [where] [when], with [whom]", then Chalein: call a break by finishing a sentence
export function SentenceComposer() {
  const me = useAuthStore((s) => s.user?.name ?? 'You')
  const groups = useBreaksStore((s) => s.groups)
  const callBreak = useBreaksStore((s) => s.callBreak)
  const [place, setPlace] = useState<string | null>(null)
  const [when, setWhen] = useState<string | null>(null)
  const [group, setGroup] = useState<string | null>(null)
  const [called, setCalled] = useState<string | null>(null)

  const filled = [place, when, group].filter(Boolean).length
  const ready = filled === 3

  const onCall = () => {
    if (!place || !when || !group) return
    const minutes = WHENS.find((w) => w.label === when)?.minutes ?? 0
    callBreak({ place, group, minutes }, me)
    setCalled(group)
    // Hold the confirmation for a beat, then clear the sentence for the next one
    setTimeout(() => {
      setCalled(null)
      setPlace(null)
      setWhen(null)
      setGroup(null)
    }, 2200)
  }

  return (
    <div className="mx-auto max-w-4xl text-center">
      <h1 className="sr-only">Call a break</h1>
      {/* A div, not a p: the pickers' panels are block elements */}
      <div className="relative isolate z-10 text-[clamp(1.75rem,4.2vw,3.25rem)] leading-[1.75] font-medium tracking-[-0.02em] text-balance">
        <ChaiSplash pulse={filled} burst={!!called} />
        Chai at <PillPicker label="Where" placeholder="where?" value={place} options={PLACES} onChange={setPlace} />{' '}
        <PillPicker label="When" placeholder="when?" value={when} options={WHEN_LABELS} onChange={setWhen} />, with{' '}
        <PillPicker label="With whom" placeholder="whom?" value={group} options={groups.map((g) => g.name)} onChange={setGroup} />
      </div>

      <button
        type="button"
        onClick={onCall}
        disabled={!ready || !!called}
        className={cn(
          'group mt-16 inline-flex h-11 items-center gap-2 rounded-full bg-decoction pr-4 pl-5 text-[15px] font-medium text-milk',
          'transition-[transform,opacity,background-color] duration-150 ease-(--ease-out) hover:bg-black active:scale-[0.97] disabled:opacity-35',
          'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-chai',
        )}
      >
        Chalein
        <svg
          viewBox="0 0 16 16"
          className="size-4 transition-transform duration-200 ease-(--ease-out) group-enabled:group-hover:translate-x-0.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
        >
          <path d="M3 8h10M9 4l4 4-4 4" />
        </svg>
      </button>

      <p className="sr-only" aria-live="polite">
        {called ? `Break called. ${called} has been notified.` : ''}
      </p>
    </div>
  )
}
