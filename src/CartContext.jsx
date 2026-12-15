import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'

const CartContext = createContext(null)
const STORAGE_KEY = 'aroma-cart'

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? []
    } catch {
      return []
    }
  })
  const [isOpen, setIsOpen] = useState(false)
  const [toast, setToast] = useState(null)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart))
  }, [cart])

  const dismissToast = useCallback(() => setToast(null), [])

  const notify = useCallback((message) => {
    setToast({ id: Date.now(), message })
  }, [])

  const value = useMemo(
    () => ({
      cart,
      isOpen,
      toast,
      openCart: () => setIsOpen(true),
      closeCart: () => setIsOpen(false),
      notify,
      dismissToast,
      addToCart: (product) => {
        setCart((items) =>
          items.some((i) => i.id === product.id)
            ? items.map((i) => (i.id === product.id ? { ...i, quantity: i.quantity + 1 } : i))
            : [...items, { ...product, quantity: 1 }],
        )
        notify(`${product.name} foi para o carrinho`)
      },
      removeFromCart: (id) => setCart((items) => items.filter((i) => i.id !== id)),
      updateQuantity: (id, quantity) =>
        setCart((items) =>
          quantity < 1
            ? items.filter((i) => i.id !== id)
            : items.map((i) => (i.id === id ? { ...i, quantity } : i)),
        ),
      clearCart: () => setCart([]),
      totalPrice: cart.reduce((sum, i) => sum + i.price * i.quantity, 0),
      totalItems: cart.reduce((sum, i) => sum + i.quantity, 0),
    }),
    [cart, isOpen, toast, notify, dismissToast],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export const useCart = () => useContext(CartContext)
