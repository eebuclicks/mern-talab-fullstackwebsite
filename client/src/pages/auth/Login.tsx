import { useEffect, useState, type FormEvent } from 'react'
import { Link, useLocation, useNavigate } from 'react-router'
import { AnimatePresence, motion } from 'motion/react'
import { AuthField, PasswordToggle, primaryButton, secondaryButton } from '@/components/auth/AuthField'
import { CigaretteLoader } from '@/components/auth/CigaretteLoader'
import { fakeLogin } from '@/lib/auth'
import { useAuthStore } from '@/store/useAuthStore'
import { useGlassStore } from '@/store/useGlassStore'

type Errors = { email?: string; password?: string; form?: string }
type Status = 'idle' | 'pending' | 'success'

const EMAIL_RE = /^\S+@\S+\.\S+$/

export default function Login() {
  const navigate = useNavigate()
  const location = useLocation()
  const signIn = useAuthStore((s) => s.signIn)
  const { setLevel, setFogged, spill, succeed } = useGlassStore()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [errors, setErrors] = useState<Errors>({})
  const [shake, setShake] = useState(0)
  const [status, setStatus] = useState<Status>('idle')

  // Half a glass per finished field
  useEffect(() => {
    if (status === 'success') return
    setLevel((EMAIL_RE.test(email) ? 0.5 : 0) + (password.length >= 6 ? 0.5 : 0))
  }, [email, password, status, setLevel])

  const fail = (next: Errors) => {
    setErrors(next)
    setShake((n) => n + 1)
    spill()
  }

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (status !== 'idle') return
    const next: Errors = {}
    if (!EMAIL_RE.test(email)) next.email = 'That email looks a bit off.'
    if (password.length < 6) next.password = 'Password needs at least 6 characters.'
    if (next.email || next.password) return fail(next)

    setErrors({})
    setStatus('pending')
    try {
      const user = await fakeLogin(email, password)
      setStatus('success')
      succeed()
      // Let the glass finish filling, then enter (back to where they were headed, if anywhere)
      const from = (location.state as { from?: string } | null)?.from ?? '/'
      setTimeout(() => {
        signIn(user)
        navigate(from, { replace: true })
      }, 1400)
    } catch (err) {
      setStatus('idle')
      fail({ form: (err as Error).message })
    }
  }

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-3">
      <h1 className="sr-only">Log in to Talab</h1>

      <AuthField
        label="Work email"
        type="email"
        autoComplete="email"
        value={email}
        error={errors.email}
        shakeKey={shake}
        onChange={(e) => setEmail(e.target.value)}
      />

      <AuthField
        label="Password"
        type={showPassword ? 'text' : 'password'}
        autoComplete="current-password"
        value={password}
        error={errors.password}
        shakeKey={shake}
        onChange={(e) => setPassword(e.target.value)}
        onFocus={() => setFogged(!showPassword)}
        onBlur={() => setFogged(false)}
        trailing={
          <PasswordToggle
            shown={showPassword}
            onToggle={() => {
              setFogged(showPassword)
              setShowPassword(!showPassword)
            }}
          />
        }
      />

      <button type="button" className="-mt-1 ml-auto bg-paper px-2 text-[13px] text-paper-ink underline-offset-4 hover:underline">
        Forgot password?
      </button>

      <AnimatePresence>
        {errors.form && (
          <motion.p
            role="alert"
            className="rounded-full border border-clay bg-milk px-5 py-2 text-[13px] text-clay"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
          >
            {errors.form}
          </motion.p>
        )}
      </AnimatePresence>

      <button type="submit" className={primaryButton} disabled={status !== 'idle'} aria-busy={status === 'pending'}>
        {status === 'pending' && (
          <>
            <CigaretteLoader />
            <span>One sutta break…</span>
          </>
        )}
        {status === 'success' && <span>Chai's ready, come in</span>}
        {status === 'idle' && <span>Log in</span>}
      </button>

      <Link to="/signup" className={`${secondaryButton} mx-auto mt-2`}>
        Create an account
      </Link>
    </form>
  )
}
