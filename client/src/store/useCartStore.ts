import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { MenuItem } from '@/lib/api'

type CartLine = { item: MenuItem; qty: number }

type CartState = {
  lines: CartLine[]
  add: (item: MenuItem) => void
  remove: (id: string) => void
  clear: () => void
}

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      lines: [],
      add: (item) =>
        set((s) => {
          const existing = s.lines.find((l) => l.item._id === item._id)
          if (existing) {
            return {
              lines: s.lines.map((l) =>
                l.item._id === item._id ? { ...l, qty: l.qty + 1 } : l,
              ),
            }
          }
          return { lines: [...s.lines, { item, qty: 1 }] }
        }),
      remove: (id) => set((s) => ({ lines: s.lines.filter((l) => l.item._id !== id) })),
      clear: () => set({ lines: [] }),
    }),
    { name: 'talab-cart' },
  ),
)
