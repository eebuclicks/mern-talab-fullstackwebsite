import { motion } from 'motion/react'
import { useMenu } from '@/hooks/useMenu'
import { useCartStore } from '@/store/useCartStore'

export default function Menu() {
  const { data, isPending, error } = useMenu()
  const add = useCartStore((s) => s.add)
  const count = useCartStore((s) => s.lines.reduce((n, l) => n + l.qty, 0))

  return (
    <section className="py-12">
      <div className="mb-8 flex items-end justify-between">
        <h1 className="font-display text-4xl font-bold text-chai-800">Menu</h1>
        <span className="text-sm text-chai-600">In your order: {count}</span>
      </div>

      {error && <p className="text-kulhad">Couldn't reach the tapri: {error.message}</p>}

      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {isPending
          ? // Skeletons instead of a spinner
            Array.from({ length: 6 }).map((_, i) => (
              <li key={i} className="h-32 animate-pulse rounded-2xl bg-chai-100" />
            ))
          : data?.map((item, i) => (
              <motion.li
                key={item._id}
                className="flex flex-col justify-between rounded-2xl bg-white p-5 shadow-sm ring-1 ring-chai-100"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05, type: 'spring', stiffness: 200, damping: 24 }}
                whileHover={{ y: -4 }}
              >
                <div>
                  <h2 className="font-semibold">{item.name}</h2>
                  {item.description && (
                    <p className="mt-1 text-sm text-chai-600">{item.description}</p>
                  )}
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <span className="font-display text-lg">₹{item.price}</span>
                  <motion.button
                    whileTap={{ scale: 0.92 }}
                    onClick={() => add(item)}
                    disabled={!item.available}
                    className="rounded-full bg-chai-200 px-4 py-1.5 text-sm font-medium hover:bg-chai-400 disabled:opacity-40"
                  >
                    {item.available ? 'Add' : 'Sold out'}
                  </motion.button>
                </div>
              </motion.li>
            ))}
      </ul>
    </section>
  )
}
