// Thin fetch wrapper. In dev, Vite proxies /api to the Express server.
const BASE = import.meta.env.VITE_API_URL ?? '/api'

export async function api<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    headers: { 'Content-Type': 'application/json', ...init?.headers },
    ...init,
  })
  if (!res.ok) {
    const body = await res.json().catch(() => ({}))
    throw new Error(body.message ?? `Request failed: ${res.status}`)
  }
  return res.json() as Promise<T>
}

export type MenuItem = {
  _id: string
  name: string
  description?: string
  price: number
  category: 'chai' | 'snacks' | 'sutta' | 'other'
  available: boolean
}
