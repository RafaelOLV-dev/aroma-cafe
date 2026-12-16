import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { Plus } from 'lucide-react'
import { useCart } from '../CartContext.jsx'
import { formatPrice } from '../data/products.js'

export default function ProductCard({ product, index, onViewDetails }) {
  const { addToCart } = useCart()
  const ref = useRef(null)

  // Inclinação 3D seguindo o mouse.
  const mx = useMotionValue(0.5)
  const my = useMotionValue(0.5)
  const rotateX = useSpring(useTransform(my, [0, 1], [8, -8]), { stiffness: 200, damping: 20 })
  const rotateY = useSpring(useTransform(mx, [0, 1], [-8, 8]), { stiffness: 200, damping: 20 })
  const glow = useTransform([mx, my], ([x, y]) =>
    `radial-gradient(400px circle at ${x * 100}% ${y * 100}%, rgba(214,162,95,0.18), transparent 50%)`,
  )

  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width)
    my.set((e.clientY - r.top) / r.height)
  }
  const onLeave = () => {
    mx.set(0.5)
    my.set(0.5)
  }

  return (
    <motion.article
      ref={ref}
      layout
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.6, delay: Math.min(index, 7) * 0.06, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      className="group relative flex flex-col rounded-[2rem] bg-roast border border-crema/8 p-3 hover:border-caramel/40 transition-colors"
    >
      <motion.div style={{ background: glow }} className="pointer-events-none absolute inset-0 rounded-[2rem] opacity-0 group-hover:opacity-100 transition-opacity" />

      <button
        onClick={() => onViewDetails(product)}
        className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] text-left"
        aria-label={`Ver detalhes de ${product.name}`}
      >
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-espresso/90 via-transparent to-transparent" />
        {product.tag && (
          <span className="absolute top-4 left-4 rounded-full bg-crema/90 backdrop-blur px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-espresso">
            {product.tag}
          </span>
        )}
        <span className="absolute bottom-4 left-4 text-[11px] uppercase tracking-[0.25em] text-gold-light">
          {product.category}
        </span>
        <span className="absolute bottom-4 right-4 translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 text-xs text-crema/90 underline underline-offset-4">
          Ver detalhes
        </span>
      </button>

      <div className="relative flex flex-1 flex-col px-3 pt-5 pb-3">
        <h3 className="font-display text-2xl leading-tight">{product.name}</h3>
        <p className="mt-2 text-sm text-crema/55 leading-relaxed line-clamp-2">{product.description}</p>
        <div className="mt-auto pt-6 flex items-center justify-between">
          <span className="font-display text-2xl text-gold-light">{formatPrice(product.price)}</span>
          <motion.button
            whileTap={{ scale: 0.85, rotate: 90 }}
            onClick={() => addToCart(product)}
            className="grid place-items-center w-12 h-12 rounded-full bg-crema text-espresso hover:bg-caramel transition-colors shadow-lg"
            aria-label={`Adicionar ${product.name} ao carrinho`}
          >
            <Plus className="w-5 h-5" />
          </motion.button>
        </div>
      </div>
    </motion.article>
  )
}
