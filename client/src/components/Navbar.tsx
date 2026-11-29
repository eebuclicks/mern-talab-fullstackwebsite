import { NavLink } from 'react-router'
import { motion } from 'motion/react'
import { cn } from '@/lib/utils'

const links = [
  { to: '/', label: 'Home' },
  { to: '/menu', label: 'Menu' },
]

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-chai-200/60 bg-chai-50/80 backdrop-blur-md">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <NavLink to="/" className="font-display text-2xl font-bold text-chai-800">
          Talab ☕
        </NavLink>
        <ul className="flex gap-1">
          {links.map(({ to, label }) => (
            <li key={to}>
              <NavLink to={to} end className="relative block px-4 py-2 text-sm font-medium">
                {({ isActive }) => (
                  <>
                    {/* Shared layoutId makes the pill glide between links */}
                    {isActive && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 rounded-full bg-chai-200"
                        transition={{ type: 'spring', stiffness: 400, damping: 35 }}
                      />
                    )}
                    <span className={cn('relative', isActive ? 'text-chai-950' : 'text-chai-600')}>
                      {label}
                    </span>
                  </>
                )}
              </NavLink>
            </li>
          ))}
          <li className="ml-2">
            <NavLink
              to="/login"
              className="block rounded-full bg-chai-800 px-4 py-2 text-sm font-medium text-chai-50 transition-colors hover:bg-chai-950"
            >
              Login
            </NavLink>
          </li>
        </ul>
      </nav>
    </header>
  )
}
