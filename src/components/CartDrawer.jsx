import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Loader2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react'
import { useCart } from '../CartContext.jsx'
import { formatPrice } from '../data/products.js'
import { brand } from '../data/site.js'

export default function CartDrawer() {
  const { cart, isOpen, closeCart, updateQuantity, removeFromCart, clearCart, totalPrice, notify } = useCart()
  const [processing, setProcessing] = useState(false)

  const checkout = () => {
    setProcessing(true)
    setTimeout(() => {
      notify(`Pedido de ${formatPrice(totalPrice)} confirmado! Obrigado por escolher o ${brand.fullName} ☕`)
      clearCart()
      closeCart()
      setProcessing(false)
    }, 1500)
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 34 }}
            className="fixed right-0 top-0 z-[70] h-full w-full max-w-md flex flex-col bg-roast border-l border-crema/10 shadow-2xl"
          >
            <div className="flex items-center justify-between p-6 border-b border-crema/10">
              <h2 className="font-display text-3xl">Seu carrinho</h2>
              <button onClick={closeCart} className="grid place-items-center w-11 h-11 rounded-full hover:bg-crema/10" aria-label="Fechar carrinho">
                <X className="w-5 h-5" />
              </button>
            </div>

            {cart.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center text-center p-8">
                <div className="grid place-items-center w-24 h-24 rounded-full bg-espresso border border-crema/10 mb-6">
                  <ShoppingBag className="w-9 h-9 text-caramel" />
                </div>
                <h3 className="font-display text-2xl mb-2">Carrinho vazio</h3>
                <p className="text-crema/50 max-w-[240px]">Adicione alguns produtos deliciosos para continuar.</p>
                <button onClick={closeCart} className="mt-8 rounded-full border border-crema/20 px-6 py-3 text-sm hover:bg-crema/10">
                  Ver o menu
                </button>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto p-6 space-y-4">
                  <AnimatePresence initial={false}>
                    {cart.map((item) => (
                      <motion.div
                        key={item.id}
                        layout
                        initial={{ opacity: 0, x: 40 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 80, height: 0, marginTop: 0 }}
                        className="flex gap-4 rounded-3xl bg-espresso/70 border border-crema/5 p-3"
                      >
                        <img src={item.image} alt={item.name} className="w-20 h-20 rounded-2xl object-cover flex-shrink-0" />
                        <div className="flex-1 min-w-0">
                          <div className="flex justify-between gap-2">
                            <h4 className="font-medium leading-tight line-clamp-2">{item.name}</h4>
                            <button onClick={() => removeFromCart(item.id)} className="text-crema/40 hover:text-ember transition-colors" aria-label="Remover">
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                          <div className="flex items-center justify-between mt-3">
                            <div className="flex items-center gap-1 rounded-full bg-roast border border-crema/10 p-1">
                              <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="grid place-items-center w-7 h-7 rounded-full hover:bg-crema/10">
                                <Minus className="w-3.5 h-3.5" />
                              </button>
                              <span className="w-6 text-center text-sm font-semibold">{item.quantity}</span>
                              <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="grid place-items-center w-7 h-7 rounded-full hover:bg-crema/10">
                                <Plus className="w-3.5 h-3.5" />
                              </button>
                            </div>
                            <span className="font-display text-lg text-caramel-light">{formatPrice(item.price * item.quantity)}</span>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>

                <div className="border-t border-crema/10 p-6 space-y-4">
                  <div className="flex justify-between items-end">
                    <span className="text-crema/60">Total do pedido</span>
                    <span className="font-display text-4xl">{formatPrice(totalPrice)}</span>
                  </div>
                  <button
                    onClick={checkout}
                    disabled={processing}
                    className="w-full flex items-center justify-center gap-2 rounded-full bg-caramel py-4 font-semibold text-espresso text-lg hover:bg-caramel-light disabled:opacity-70 active:scale-[0.98] transition"
                  >
                    {processing ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" /> Processando...
                      </>
                    ) : (
                      'Finalizar compra'
                    )}
                  </button>
                  <button onClick={clearCart} className="w-full py-2 text-sm text-crema/40 hover:text-ember transition-colors">
                    Esvaziar carrinho
                  </button>
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
