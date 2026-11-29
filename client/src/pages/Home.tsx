import { AnimatePresence, motion } from 'motion/react'
import { SentenceComposer } from '@/components/home/SentenceComposer'
import { TeamIcons } from '@/components/home/TeamIcons'
import { TodayRuler } from '@/components/home/TodayRuler'
import { EASE_OUT } from '@/lib/motion'
import { MINUTE, fmtClock, useNow } from '@/lib/time'
import { useAuthStore } from '@/store/useAuthStore'
import { useBreaksStore } from '@/store/useBreaksStore'

function greeting(hour: number) {
  if (hour < 12) return 'Good morning'
  if (hour < 17) return 'Good afternoon'
  return 'Good evening'
}

export default function Home() {
  const user = useAuthStore((s) => s.user)
  const breaks = useBreaksStore((s) => s.breaks)
  const now = useNow(30_000)
  const me = user?.name ?? 'You'
  // Older sessions may hold names derived from emails with digits; never greet "1"
  const first = me.replace(/\d+/g, '').trim().split(' ')[0]
  // Keep breaks that started up to 10 minutes ago; people are still walking over
  const live = breaks.filter((b) => b.at > now - 10 * MINUTE)

  return (
    <div className="pb-24">
      {/* Top padding leaves room for the chaiwala hanging off the top bar */}
      <section className="pt-20 sm:pt-24">
        <p className="mb-5 text-center text-[15px] text-paper-ink">
          {greeting(new Date(now).getHours())}
          {first && `, ${first}`}
        </p>
        <SentenceComposer />
      </section>

      <div className="mx-auto max-w-4xl">
        <div className="mt-16">
          <TodayRuler />
        </div>

        <section aria-labelledby="live-heading" className="mt-10">
          <div className="mb-2 flex items-baseline justify-between gap-4">
            <h2 id="live-heading" className="text-[15px] font-semibold">
              Happening soon
            </h2>
            <span className="text-[11px] text-paper-ink">Demo data</span>
          </div>
          {live.length === 0 ? (
            <p className="border-y border-paper-edge py-8 text-center text-[15px] text-paper-ink">
              No breaks yet. Fill the sentence above and be the first.
            </p>
          ) : (
            // A plain timetable: time and team, nothing else
            <ul className="divide-y divide-paper-edge border-y border-paper-edge">
              <AnimatePresence initial={false}>
                {live.map((b) => (
                  <motion.li
                    key={b.id}
                    layout
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, transition: { duration: 0.12 } }}
                    transition={{ duration: 0.25, ease: EASE_OUT }}
                    className="flex items-baseline justify-between gap-6 py-4"
                  >
                    <span className="text-[1.375rem] font-semibold tracking-[-0.01em] tabular-nums">{fmtClock(b.at)}</span>
                    <span className="truncate text-[15px]">{b.group}</span>
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>
          )}
        </section>

        <div className="mt-14">
          <TeamIcons />
        </div>
      </div>
    </div>
  )
}
