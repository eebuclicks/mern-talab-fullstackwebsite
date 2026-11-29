import { useEffect, useState } from 'react'

export const MINUTE = 60_000

/** Re-renders on an interval so countdowns stay current */
export function useNow(intervalMs = 30_000) {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), intervalMs)
    return () => clearInterval(id)
  }, [intervalMs])
  return now
}

/** 4:15 pm */
export function fmtClock(ms: number) {
  return new Date(ms).toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit' }).toLowerCase()
}

/** 3 pm (hour ticks) */
export function fmtHour(ms: number) {
  return new Date(ms).toLocaleTimeString('en-IN', { hour: 'numeric' }).toLowerCase()
}

/** in 8 min · now · started 3 min ago */
export function fmtUntil(ms: number, now: number) {
  const mins = Math.round((ms - now) / MINUTE)
  if (mins > 59) return `in ${Math.floor(mins / 60)}h ${mins % 60}m`
  if (mins > 0) return `in ${mins} min`
  if (mins === 0) return 'now'
  return `started ${-mins} min ago`
}

/** 2 min ago · 1 h ago */
export function fmtAgo(ms: number, now: number) {
  const mins = Math.max(0, Math.round((now - ms) / MINUTE))
  if (mins < 1) return 'just now'
  if (mins < 60) return `${mins} min ago`
  return `${Math.floor(mins / 60)} h ago`
}
