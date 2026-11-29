import { Link } from 'react-router'
import { PEEKER_BELOW, Peeker } from '@/components/Peeker'
import { Popover } from '@/components/Popover'
import { fmtAgo, useNow } from '@/lib/time'
import { cn } from '@/lib/utils'
import { useAuthStore } from '@/store/useAuthStore'
import { useBreaksStore } from '@/store/useBreaksStore'

const roundButton =
  'relative grid size-10 place-items-center rounded-full border border-paper-edge bg-milk transition-[transform,border-color] duration-150 ease-(--ease-out) hover:border-decoction active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-chai'

export function TopBar() {
  return (
    <header className="sticky top-0 z-40 border-b border-paper-edge bg-paper">
      {/* Peeks over the header's bottom edge and rides along while you scroll */}
      <div
        className="pointer-events-none absolute bottom-0 left-1/2 w-[200px] sm:w-[230px]"
        style={{ transform: `translate(-50%, ${PEEKER_BELOW * 100}%)` }}
      >
        <Peeker />
      </div>
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <Link to="/" lang="hi" className="font-signboard text-[2rem] leading-none">
          तलब
        </Link>
        <div className="flex items-center gap-2">
          <Notifications />
          <Account />
        </div>
      </div>
    </header>
  )
}

function Notifications() {
  const notes = useBreaksStore((s) => s.notes)
  const markAllRead = useBreaksStore((s) => s.markAllRead)
  const now = useNow(60_000)
  const unread = notes.filter((n) => !n.read).length

  return (
    <Popover
      label={unread ? `Notifications, ${unread} unread` : 'Notifications'}
      buttonClassName={roundButton}
      onOpen={() => setTimeout(markAllRead, 1200)}
      buttonContent={
        <>
          <svg viewBox="0 0 24 24" className="size-[18px]" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M6 8a6 6 0 1 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
            <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
          </svg>
          {unread > 0 && (
            <span className="absolute -top-0.5 -right-0.5 grid size-[18px] place-items-center rounded-full bg-clay text-[10px] font-semibold text-milk tabular-nums">
              {unread}
            </span>
          )}
        </>
      }
    >
      {() => (
        <div className="w-[300px]">
          <p className="px-3 pt-2 pb-1 text-[13px] font-semibold">Notifications</p>
          <ul>
            {notes.slice(0, 6).map((n) => (
              <li key={n.id} className="flex gap-3 rounded-2xl px-3 py-2.5">
                <span className={cn('mt-1.5 size-2 shrink-0 rounded-full', n.read ? 'bg-transparent' : 'bg-clay')} />
                <div className="min-w-0">
                  <p className="text-[14px] leading-snug">{n.text}</p>
                  <p className="mt-0.5 text-[12px] text-paper-ink">
                    {n.detail} · {fmtAgo(n.at, now)}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </Popover>
  )
}

function Account() {
  const user = useAuthStore((s) => s.user)
  const signOut = useAuthStore((s) => s.signOut)
  const initials = (user?.name ?? '?')
    .split(' ')
    .map((p) => p[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()

  return (
    <Popover
      label="Account"
      buttonClassName={cn(roundButton, 'bg-decoction text-[13px] font-semibold text-milk')}
      buttonContent={initials}
    >
      {() => (
        <div className="w-[220px] p-1">
          <p className="px-3 pt-2 text-[14px] font-medium">{user?.name}</p>
          <p className="truncate px-3 pb-2 text-[12px] text-paper-ink">{user?.email}</p>
          <button
            type="button"
            onClick={signOut}
            className="w-full rounded-full px-3 py-2 text-left text-[14px] text-clay transition-colors hover:bg-paper"
          >
            Log out
          </button>
        </div>
      )}
    </Popover>
  )
}
