import { motion } from 'motion/react'
import { Glass } from '@/components/Glass'
import { fmtClock, fmtHour, useNow } from '@/lib/time'
import { cn } from '@/lib/utils'
import { useBreaksStore, type Break } from '@/store/useBreaksStore'

const HOUR = 3_600_000
const SPAN_HOURS = 6
// Markers closer than this (fraction of the ruler) go to the upper lane
const MIN_GAP = 0.07

/** Two lanes: a marker that would crowd its neighbour moves up a row */
function assignLanes(items: { b: Break; x: number }[]) {
  const last = [-Infinity, -Infinity]
  return items.map((it) => {
    const lane = it.x - last[0] >= MIN_GAP ? 0 : it.x - last[1] >= MIN_GAP ? 1 : last[0] <= last[1] ? 0 : 1
    last[lane] = it.x
    return { ...it, lane }
  })
}

// Today at a glance: the next few hours, breaks as little glasses, a live "now" line
export function TodayRuler() {
  const now = useNow(30_000)
  const breaks = useBreaksStore((s) => s.breaks)
  const start = Math.floor(now / HOUR) * HOUR
  const end = start + SPAN_HOURS * HOUR
  const frac = (t: number) => (t - start) / (end - start)
  const pct = (t: number) => `${frac(t) * 100}%`
  const ticks = Array.from({ length: SPAN_HOURS + 1 }, (_, i) => start + i * HOUR)
  const markers = assignLanes(
    breaks
      .filter((b) => b.at >= start && b.at <= end)
      .sort((a, b) => a.at - b.at)
      .map((b) => ({ b, x: frac(b.at) })),
  )

  return (
    <section aria-label="Today's breaks timeline" className="-mx-4 overflow-x-auto overflow-y-hidden px-4 [scrollbar-width:none] sm:mx-0 sm:px-0 [&::-webkit-scrollbar]:hidden">
      {/* Rows top to bottom: now tag · upper lane · lower lane · line · hour labels */}
      <div className="relative h-32 min-w-[600px]">
        <div className="absolute inset-x-0 top-[96px] h-px bg-paper-edge" />

        {ticks.map((t, i) => (
          <div
            key={t}
            className={cn('absolute top-[96px]', i === 0 ? '' : i === ticks.length - 1 ? '-translate-x-full' : '-translate-x-1/2')}
            style={{ left: pct(t) }}
          >
            <div className={cn('h-1.5 w-px bg-paper-edge', i === 0 ? '' : i === ticks.length - 1 ? 'ml-auto' : 'mx-auto')} />
            <p className="mt-1.5 text-[11px] whitespace-nowrap text-paper-ink tabular-nums">{fmtHour(t)}</p>
          </div>
        ))}

        {markers.map(({ b, lane }) => (
          <motion.div
            key={b.id}
            layout
            className={cn('absolute flex -translate-x-1/2 flex-col items-center', lane === 0 ? 'top-[58px]' : 'top-[20px]')}
            style={{ left: pct(b.at) }}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', duration: 0.45, bounce: 0.15 }}
            title={`${fmtClock(b.at)} · ${b.place} · ${b.going.length} of ${b.capacity}`}
          >
            <p className="mb-1 text-[10px] leading-none whitespace-nowrap text-paper-ink tabular-nums">
              {fmtClock(b.at).replace(/\s?[ap]m$/, '')}
            </p>
            <Glass level={b.going.length / b.capacity} className="h-[22px] w-[13px]" />
            {/* Upper-lane markers keep a stem down to the line */}
            {lane === 1 && <span className="h-[38px] w-px border-l border-dashed border-paper-ink/40" />}
          </motion.div>
        ))}

        <div className="absolute top-0 h-[96px] -translate-x-1/2" style={{ left: pct(now) }}>
          <p className="rounded-full bg-clay px-1.5 py-0.5 text-[9px] leading-none font-semibold tracking-wide text-milk uppercase">now</p>
          <div className="mx-auto mt-1 h-[calc(100%-17px)] w-[2px] rounded-full bg-clay/70" />
          <motion.span
            className="absolute bottom-0 left-1/2 size-2 -translate-x-1/2 translate-y-1/2 rounded-full bg-clay"
            animate={{ scale: [1, 1.5, 1], opacity: [1, 0.6, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          />
        </div>
      </div>
    </section>
  )
}
