import { cn } from '@/lib/utils'
import { useBreaksStore } from '@/store/useBreaksStore'

// One tone per team so the icons tell apart at a glance
const TONES = ['bg-decoction text-milk', 'bg-chai text-decoction', 'border border-decoction bg-milk text-decoction']

const initials = (name: string) =>
  name
    .split(' ')
    .map((w) => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()

// My teams as round icons with their names underneath
export function TeamIcons() {
  const groups = useBreaksStore((s) => s.groups)

  return (
    <section aria-labelledby="teams-heading">
      <h2 id="teams-heading" className="text-[15px] font-semibold">
        My teams
      </h2>
      <ul className="mt-5 flex flex-wrap gap-6">
        {groups.map((g, i) => (
          <li key={g.name}>
            <button
              type="button"
              className="group flex w-16 flex-col items-center gap-2 focus-visible:outline-none"
              aria-label={`${g.name}, ${g.members} members`}
            >
              <span
                className={cn(
                  'grid size-14 place-items-center rounded-full text-[15px] font-semibold transition-transform duration-150 ease-(--ease-out) group-hover:-translate-y-0.5 group-active:scale-[0.97] group-focus-visible:outline-2 group-focus-visible:outline-offset-2 group-focus-visible:outline-chai',
                  TONES[i % TONES.length],
                )}
              >
                {initials(g.name)}
              </span>
              <span className="w-full truncate text-center text-[12px] text-paper-ink">{g.name}</span>
            </button>
          </li>
        ))}
        <li>
          <button type="button" className="group flex w-16 flex-col items-center gap-2 focus-visible:outline-none" aria-label="New team">
            <span className="grid size-14 place-items-center rounded-full border border-dashed border-paper-ink/50 text-paper-ink transition-[transform,border-color] duration-150 ease-(--ease-out) group-hover:border-decoction group-active:scale-[0.97] group-focus-visible:outline-2 group-focus-visible:outline-offset-2 group-focus-visible:outline-chai">
              <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden>
                <path d="M8 3v10M3 8h10" />
              </svg>
            </span>
            <span className="text-[12px] text-paper-ink">New</span>
          </button>
        </li>
      </ul>
    </section>
  )
}
