import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type User = { name: string; email: string }

type AuthState = {
  user: User | null
  signIn: (user: User) => void
  signOut: () => void
}

// Session kept in localStorage until the real API issues tokens
export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      signIn: (user) => set({ user }),
      signOut: () => set({ user: null }),
    }),
    { name: 'talab-auth' },
  ),
)
