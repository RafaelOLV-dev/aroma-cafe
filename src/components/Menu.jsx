import { BookOpen } from 'lucide-react'
import { categories, products, slugify } from '../data/products.js'
import ProductCard from './ProductCard.jsx'
import Reveal from './Reveal.jsx'

const featured = products.filter((p) => p.featured)

// Na página inicial ficam só os mais pedidos; o cardápio completo abre em #/cardapio.
export default function Menu({ onViewDetails }) {
  return (
    <section id="menu" className="relative max-w-7xl mx-auto px-6 py-32">
      <div className="absolute top-40 -left-40 w-96 h-96 rounded-full bg-caramel/10 blur-[120px] pointer-events-none" />

      <Reveal className="mb-14">
        <p className="text-gold uppercase tracking-[0.35em] text-xs font-semibold mb-5">— O cardápio</p>
        <h2 className="font-display text-6xl md:text-8xl font-light tracking-[-0.03em] leading-[0.9]">
          Os mais <em className="text-gradient">pedidos</em>
        </h2>
        <p className="mt-5 text-crema/60 text-lg">Os favoritos de quem passa por aqui.</p>
      </Reveal>

      <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-6">
        {featured.map((p, i) => (
          <ProductCard key={p.id} product={p} index={i} onViewDetails={onViewDetails} />
        ))}
      </div>

      <Reveal className="mt-10">
        <div className="relative overflow-hidden rounded-[2rem] border border-crema/10 bg-roast p-8 md:p-12 grid lg:grid-cols-[1fr_auto] gap-10 items-center">
          <div className="absolute -right-24 -top-24 w-72 h-72 rounded-full bg-gold/10 blur-[90px] pointer-events-none" />
          <div className="relative">
            <h3 className="font-display text-4xl md:text-5xl font-light">Cardápio completo</h3>
            <p className="mt-3 text-crema/60 text-lg">
              {products.length} itens entre cafés, bebidas geladas, doces e salgados.
            </p>
            <div className="mt-7 flex flex-wrap gap-2">
              {categories.slice(1).map((c) => (
                <a
                  key={c}
                  href={`#/cardapio/${slugify(c)}`}
                  className="rounded-full border border-crema/15 px-5 py-2.5 text-sm text-crema/80 hover:border-gold/60 hover:text-crema transition-colors"
                >
                  {c} <span className="text-crema/40">{products.filter((p) => p.category === c).length}</span>
                </a>
              ))}
            </div>
          </div>
          <a
            href="#/cardapio"
            className="relative inline-flex items-center justify-center gap-3 rounded-full bg-gold px-10 py-5 font-semibold text-espresso text-lg shadow-[0_10px_50px_-12px] shadow-gold/60 hover:bg-gold-light transition-colors active:scale-95"
          >
            <BookOpen className="w-5 h-5" /> Abrir o cardápio
          </a>
        </div>
      </Reveal>
    </section>
  )
}
