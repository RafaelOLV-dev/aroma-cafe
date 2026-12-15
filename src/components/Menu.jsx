import { useMemo, useState } from 'react'
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion'
import { Search } from 'lucide-react'
import { categories, products } from '../data/products.js'
import ProductCard from './ProductCard.jsx'
import Reveal from './Reveal.jsx'

export default function Menu({ onViewDetails }) {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('Todos')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return products.filter(
      (p) =>
        (category === 'Todos' || p.category === category) &&
        (!q || p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q)),
    )
  }, [query, category])

  return (
    <section id="menu" className="relative max-w-7xl mx-auto px-6 py-32">
      <div className="absolute top-40 -left-40 w-96 h-96 rounded-full bg-caramel/10 blur-[120px] pointer-events-none" />

      <Reveal className="flex flex-col md:flex-row md:items-end md:justify-between gap-10 mb-14">
        <div>
          <p className="text-caramel uppercase tracking-[0.35em] text-xs font-semibold mb-5">— O cardápio</p>
          <h2 className="font-display text-6xl md:text-8xl font-light tracking-[-0.03em] leading-[0.9]">
            Nosso <em className="text-gradient">menu</em>
          </h2>
          <p className="mt-5 text-crema/60 text-lg">Escolha com calma, saboreie com prazer.</p>
        </div>

        <label className="relative w-full md:w-80">
          <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-crema/40" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar no menu..."
            className="w-full rounded-full border border-crema/15 bg-roast/80 pl-12 pr-5 py-4 text-crema placeholder:text-crema/35 focus:outline-none focus:border-caramel/70 focus:ring-4 focus:ring-caramel/10 transition"
          />
        </label>
      </Reveal>

      <LayoutGroup>
        <div className="flex flex-wrap gap-2 mb-12">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={`relative px-6 py-2.5 rounded-full text-sm font-medium transition-colors ${
                category === c ? 'text-espresso' : 'text-crema/70 hover:text-crema border border-crema/10'
              }`}
            >
              {category === c && (
                <motion.span
                  layoutId="cat-pill"
                  className="absolute inset-0 rounded-full bg-crema"
                  transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                />
              )}
              <span className="relative">{c}</span>
            </button>
          ))}
        </div>

        <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} onViewDetails={onViewDetails} />
            ))}
          </AnimatePresence>
        </motion.div>
      </LayoutGroup>

      {filtered.length === 0 && (
        <p className="text-center py-24 text-xl text-crema/50 font-display italic">
          Nenhum produto encontrado para “{query}”.
        </p>
      )}
    </section>
  )
}
