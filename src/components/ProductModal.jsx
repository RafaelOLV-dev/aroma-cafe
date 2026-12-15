import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Minus, Plus, ShoppingBag, X } from 'lucide-react'
import { useCart } from '../CartContext.jsx'
import { formatPrice } from '../data/products.js'

export default function ProductModal({ product, onClose }) {
  const { cart, addToCart, updateQuantity } = useCart()
  const qty = product ? cart.find((i) => i.id === product.id)?.quantity ?? 0 : 0

  useEffect(() => {
    if (!product) return
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [product, onClose])

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          className="fixed inset-0 z-[80] grid place-items-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="absolute inset-0 bg-black/70 backdrop-blur-md" onClick={onClose} />
          <motion.div
            role="dialog"
            aria-modal="true"
            initial={{ opacity: 0, y: 60, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 260, damping: 26 }}
            className="relative w-full max-w-4xl grid md:grid-cols-2 overflow-hidden rounded-[2rem] bg-roast border border-crema/10 shadow-2xl"
          >
            <div className="relative h-72 md:h-auto">
              <motion.img
                src={product.image}
                alt={product.name}
                initial={{ scale: 1.2 }}
                animate={{ scale: 1 }}
                transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-transparent via-transparent to-roast/60" />
            </div>

            <div className="p-8 md:p-10 flex flex-col">
              <button
                onClick={onClose}
                className="absolute top-4 right-4 grid place-items-center w-11 h-11 rounded-full bg-espresso/70 backdrop-blur hover:bg-crema hover:text-espresso transition-colors"
                aria-label="Fechar"
              >
                <X className="w-5 h-5" />
              </button>
              <p className="text-caramel uppercase tracking-[0.3em] text-xs font-semibold">{product.category}</p>
              <h2 className="font-display text-4xl md:text-5xl font-light mt-3 leading-tight">{product.name}</h2>
              <p className="mt-5 text-crema/70 leading-relaxed">{product.description}</p>
              {product.ingredients && (
                <div className="mt-6">
                  <p className="text-xs uppercase tracking-widest text-crema/40 mb-2">Ingredientes</p>
                  <p className="text-crema/80">{product.ingredients}</p>
                </div>
              )}

              <div className="mt-auto pt-10 flex items-center justify-between gap-4 border-t border-crema/10">
                <div>
                  <p className="text-xs uppercase tracking-widest text-crema/40">Preço</p>
                  <p className="font-display text-4xl text-caramel-light">{formatPrice(product.price)}</p>
                </div>
                {qty > 0 ? (
                  <div className="flex items-center gap-3 rounded-full bg-espresso border border-crema/10 p-1.5">
                    <button onClick={() => updateQuantity(product.id, qty - 1)} className="grid place-items-center w-10 h-10 rounded-full hover:bg-crema/10">
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-6 text-center font-semibold">{qty}</span>
                    <button onClick={() => updateQuantity(product.id, qty + 1)} className="grid place-items-center w-10 h-10 rounded-full bg-crema text-espresso hover:bg-caramel">
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => addToCart(product)}
                    className="flex items-center gap-2 rounded-full bg-caramel px-7 py-4 font-semibold text-espresso hover:bg-caramel-light active:scale-95 transition"
                  >
                    <ShoppingBag className="w-4 h-4" /> Adicionar
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
