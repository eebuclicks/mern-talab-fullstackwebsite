import { create } from 'zustand'
import { MINUTE } from '@/lib/time'

// Demo data until the API exists: breaks, groups and notifications live in memory

export type Break = {
  id: string
  at: number
  place: string
  group: string
  host: string
  going: string[]
  capacity: number
}

export type Note = { id: string; text: string; detail: string; at: number; read: boolean }

export type Group = { name: string; members: number; online: number }

export const PLACES = ['Tapri, gate 2', 'Terrace', 'Pantry', 'Café downstairs'] as const

export const WHENS = [
  { label: 'right now', minutes: 0 },
  { label: 'in 10 min', minutes: 10 },
  { label: 'in 20 min', minutes: 20 },
  { label: 'in 45 min', minutes: 45 },
] as const

/** Now plus `minutes`, rounded to the nearest 5 (or the next minute for "right now") */
function slot(minutes: number) {
  const t = Date.now() + minutes * MINUTE
  return minutes === 0 ? Math.ceil(t / MINUTE) * MINUTE : Math.round(t / (5 * MINUTE)) * 5 * MINUTE
}

const SAMPLE_BREAKS: Break[] = [
  { id: 'b1', at: slot(10), place: 'Tapri, gate 2', group: 'Design team', host: 'Rohan', going: ['Rohan', 'Aditi', 'Sameer'], capacity: 6 },
  { id: 'b2', at: slot(25), place: 'Terrace', group: '3rd floor', host: 'Aditi', going: ['Aditi', 'Neha'], capacity: 8 },
  { id: 'b3', at: slot(95), place: 'Pantry', group: 'Chai gang', host: 'Sameer', going: ['Sameer'], capacity: 4 },
]

const SAMPLE_NOTES: Note[] = [
  { id: 'n1', text: 'Rohan called a break', detail: 'Tapri, gate 2 · Design team', at: Date.now() - 2 * MINUTE, read: false },
  { id: 'n2', text: 'Aditi joined your 11:05 break', detail: 'Terrace', at: Date.now() - 50 * MINUTE, read: false },
  { id: 'n3', text: 'Break moved to 4:30', detail: '3rd floor', at: Date.now() - 90 * MINUTE, read: true },
]

type BreaksState = {
  breaks: Break[]
  notes: Note[]
  groups: Group[]
  today: { breaks: number; chai: number; minutes: number }
  callBreak: (input: { place: string; group: string; minutes: number }, me: string) => Break
  toggleJoin: (id: string, me: string) => void
  markAllRead: () => void
}

let nextId = 1

export const useBreaksStore = create<BreaksState>()((set) => ({
  breaks: SAMPLE_BREAKS,
  notes: SAMPLE_NOTES,
  groups: [
    { name: 'Design team', members: 8, online: 4 },
    { name: '3rd floor', members: 14, online: 9 },
    { name: 'Chai gang', members: 5, online: 2 },
  ],
  today: { breaks: 2, chai: 3, minutes: 24 },

  callBreak: ({ place, group, minutes }, me) => {
    const created: Break = { id: `new-${nextId++}`, at: slot(minutes), place, group, host: me, going: [me], capacity: 6 }
    set((s) => ({
      breaks: [...s.breaks, created].sort((a, b) => a.at - b.at),
      notes: [{ id: `note-${created.id}`, text: `You called a break · ${group} notified`, detail: place, at: Date.now(), read: true }, ...s.notes],
      today: { breaks: s.today.breaks + 1, chai: s.today.chai + 1, minutes: s.today.minutes + 12 },
    }))
    return created
  },

  toggleJoin: (id, me) =>
    set((s) => ({
      breaks: s.breaks.map((b) =>
        b.id !== id ? b : { ...b, going: b.going.includes(me) ? b.going.filter((n) => n !== me) : [...b.going, me] },
      ),
    })),

  markAllRead: () => set((s) => ({ notes: s.notes.map((n) => ({ ...n, read: true })) })),
}))
