import { create } from 'zustand'

// The cutting glass at the foot of the auth pages. Forms report progress here;
// <ChaiGlass /> and <PourStream /> render it.
type GlassState = {
  /** 0..1 how full the glass is (form completion) */
  level: number
  /** Frosted while a hidden password is being typed */
  fogged: boolean
  success: boolean
  /** Bumps on every rise, so the stream can pour */
  pours: number
  /** Bumps on every failed submit, so the glass can slosh */
  spills: number
  setLevel: (level: number) => void
  setFogged: (fogged: boolean) => void
  spill: () => void
  succeed: () => void
  reset: () => void
}

export const useGlassStore = create<GlassState>()((set) => ({
  level: 0,
  fogged: false,
  success: false,
  pours: 0,
  spills: 0,
  setLevel: (level) => set((s) => (level > s.level + 0.001 ? { level, pours: s.pours + 1 } : { level })),
  setFogged: (fogged) => set({ fogged }),
  spill: () => set((s) => ({ spills: s.spills + 1 })),
  succeed: () => set((s) => ({ success: true, fogged: false, level: 1, pours: s.level < 1 ? s.pours + 1 : s.pours })),
  reset: () => set({ level: 0, fogged: false, success: false }),
}))
