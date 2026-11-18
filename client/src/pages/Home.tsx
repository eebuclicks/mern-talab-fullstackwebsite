import { Link } from 'react-router'
import { motion } from 'motion/react'

export default function Home() {
  return (
    <section className="flex min-h-[80svh] flex-col items-center justify-center text-center">
      {/* Steam wisps rising off the cup */}
      <div className="relative mb-6 text-7xl">
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className="absolute -top-6 left-1/2 h-8 w-1 rounded-full bg-chai-400/40 blur-[2px]"
            style={{ x: (i - 1) * 12 }}
            animate={{ y: [0, -24], opacity: [0, 0.8, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, delay: i * 0.5, ease: 'easeOut' }}
          />
        ))}
        ☕
      </div>

      <motion.h1
        className="font-display text-5xl font-bold tracking-tight text-chai-800 sm:text-7xl"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 120, damping: 20 }}
      >
        Ek chai, ek sutta,
        <br />
        <span className="text-kulhad">aur thodi baatein.</span>
      </motion.h1>

      <motion.p
        className="mt-6 max-w-md text-lg text-chai-600"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        Your neighbourhood tapri, now online.
      </motion.p>

      <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }} className="mt-10">
        <Link
          to="/menu"
          className="inline-block rounded-full bg-chai-800 px-8 py-3 font-medium text-chai-50 shadow-lg shadow-chai-800/20"
        >
          See the menu →
        </Link>
      </motion.div>
    </section>
  )
}
