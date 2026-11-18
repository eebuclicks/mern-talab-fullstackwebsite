import { Link } from 'react-router'

export default function NotFound() {
  return (
    <section className="flex min-h-[60svh] flex-col items-center justify-center gap-4 text-center">
      <h1 className="font-display text-5xl font-bold text-chai-800">404</h1>
      <p className="text-chai-600">Chai thandi ho gayi. This page doesn't exist.</p>
      <Link to="/" className="underline underline-offset-4">
        Back to the tapri
      </Link>
    </section>
  )
}
