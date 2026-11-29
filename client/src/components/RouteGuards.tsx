import { Navigate, Outlet, useLocation } from 'react-router'
import { useAuthStore } from '@/store/useAuthStore'

// Logged-out visitors go to /login, remembering where they were headed
export function RequireAuth() {
  const user = useAuthStore((s) => s.user)
  const location = useLocation()
  if (!user) return <Navigate to="/login" replace state={{ from: location.pathname }} />
  return <Outlet />
}

// Logged-in users skip the auth screens
export function GuestOnly() {
  const user = useAuthStore((s) => s.user)
  if (user) return <Navigate to="/" replace />
  return <Outlet />
}
