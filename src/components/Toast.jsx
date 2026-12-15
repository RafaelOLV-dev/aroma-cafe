import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { useCart } from '../CartContext.jsx'

export default function Toast() {
  const { toast, dismissToast } = useCart()

  useEffect(() => {
    if (!toast) return
    const t = setTimeout(dismissToast, 3200)
    return () => clearTimeout(t)
  }, [toast, dismissToast])

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[90] px-4 w-full max-w-md pointer-events-none">
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 400, damping: 28 }}
            className="flex items-center gap-3 rounded-full bg-crema text-espresso pl-2 pr-6 py-2 shadow-2xl shadow-black/50"
          >
            <span className="grid place-items-center w-9 h-9 rounded-full bg-caramel flex-shrink-0">
              <Check className="w-4 h-4" />
            </span>
            <span className="text-sm font-medium">{toast.message}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
