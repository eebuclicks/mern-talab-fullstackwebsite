import { useQuery } from '@tanstack/react-query'
import { api, type MenuItem } from '@/lib/api'

export function useMenu() {
  return useQuery({
    queryKey: ['menu'],
    queryFn: () => api<MenuItem[]>('/menu'),
  })
}
