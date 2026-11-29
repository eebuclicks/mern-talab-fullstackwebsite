import { useEffect, useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router'
import { motion } from 'motion/react'
import { AuthField, PasswordToggle, primaryButton, secondaryButton } from '@/components/auth/AuthField'
import { CigaretteLoader } from '@/components/auth/CigaretteLoader'
import { fakeSignup } from '@/lib/auth'
import { passwordScore } from '@/lib/passwordStrength'
import { useAuthStore, type User } from '@/store/useAuthStore'
import { useGlassStore } from '@/store/useGlassStore'

type Errors = { name?: string; email?: string; password?: string }
type Status = 'idle' | 'pending' | 'done'

const EMAIL_RE = /^\S+@\S+\.\S+$/

export default function Signup() {
  const navigate = useNavigate()
  const signIn = useAuthStore((s) => s.signIn)
  const { setLevel, setFogged, spill, succeed } = useGlassStore()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [errors, setErrors] = useState<Errors>({})
  const [shake, setShake] = useState(0)
  const [status, setStatus] = useState<Status>('idle')
  // Held until they leave the welcome screen; signing in earlier would redirect past it
  const [user, setUser] = useState<User | null>(null)

  // A third per field; the password's third fills with its strength
  useEffect(() => {
    if (status === 'done') return
    const pw = password.length >= 8 ? passwordScore(password) / 4 : 0
    setLevel(((name.trim().length >= 2 ? 1 : 0) + (EMAIL_RE.test(email) ? 1 : 0) + pw) / 3)
  }, [name, email, password, status, setLevel])

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (status !== 'idle') return
    const next: Errors = {}
    if (name.trim().length < 2) next.name = 'Tell us your full name.'
    if (!EMAIL_RE.test(email)) next.email = 'That email looks a bit off.'
    if (password.length < 8) next.password = 'At least 8 characters. Make it strong, like the chai.'
    if (next.name || next.email || next.password) {
      setErrors(next)
      setShake((n) => n + 1)
      spill()
      return
    }

    setErrors({})
    setStatus('pending')
    const created = await fakeSignup({ name: name.trim(), email, password })
    setUser(created)
    setStatus('done')
    succeed()
  }

  if (status === 'done') {
    return (
      <motion.div
        className="flex flex-col items-center gap-3 text-center"
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
      >
        <h1 className="bg-paper px-3 text-xl font-semibold">Welcome, {name.trim().split(' ')[0]}</h1>
        <p className="bg-paper px-3 text-[15px] text-paper-ink">Your first chai is on us. Now find your group, or start one.</p>
        <button type="button" className={`${primaryButton} mt-4`} onClick={() => {
            if (user) signIn(user)
            navigate('/', { replace: true })
          }}>
          Find your group
        </button>
      </motion.div>
    )
  }

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-3">
      <h1 className="mx-auto mb-3 bg-paper px-3 text-center text-xl font-semibold">Your first chai</h1>

      <AuthField
        label="Your name"
        autoComplete="name"
        value={name}
        error={errors.name}
        shakeKey={shake}
        onChange={(e) => setName(e.target.value)}
      />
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
        label="Password (8+ characters)"
        type={showPassword ? 'text' : 'password'}
        autoComplete="new-password"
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

      <button type="submit" className={`${primaryButton} mt-2`} disabled={status !== 'idle'} aria-busy={status === 'pending'}>
        {status === 'pending' ? (
          <>
            <CigaretteLoader />
            <span>Brewing your chai…</span>
          </>
        ) : (
          <span>Create account</span>
        )}
      </button>

      <p className="mx-auto mt-2 flex items-center gap-2 bg-paper px-2 text-[13px] text-paper-ink">
        Already have an account?
        <Link to="/login" className={secondaryButton}>
          Log in
        </Link>
      </p>
    </form>
  )
}
