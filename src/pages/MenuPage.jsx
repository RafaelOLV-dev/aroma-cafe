import { useEffect, useMemo, useState } from 'react'
import { ArrowLeft, Plus, Search } from 'lucide-react'
import { useCart } from '../CartContext.jsx'
import { categories, formatPrice, products, slugify } from '../data/products.js'
import Reveal from '../components/Reveal.jsx'

const SECTIONS = categories.slice(1)
const INTROS = {
  'Cafés Quentes': 'Espresso moído na hora e leite vaporizado no ponto.',
  'Bebidas Geladas': 'Para os dias quentes de Niterói.',
  Confeitaria: 'Feitos aqui, todo dia de manhã.',
  Lanches: 'Salgados para acompanhar o café.',
}

function Row({ product, onViewDetails }) {
  const { addToCart } = useCart()
  return (
    <li className="group flex min-w-0 items-center gap-3 md:gap-4 py-5 border-b border-crema/10">
      <button onClick={() => onViewDetails(product)} className="flex flex-1 min-w-0 items-center gap-3 sm:gap-4 text-left">
        <img src={product.image} alt="" loading="lazy" className="w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 flex-shrink-0 rounded-2xl object-cover" />
        <span className="flex-1 min-w-0">
          {/* Onde a coluna é estreita (celular, e as duas colunas abaixo de 1280px) o preço desce para baixo
              do nome, para o nome caber numa linha; com espaço, volta o formato impresso: nome ····· preço. */}
          <span className="flex flex-col sm:flex-row sm:items-baseline sm:gap-3 md:flex-col md:gap-0 xl:flex-row xl:gap-3">
            <span className="font-display text-lg sm:text-xl md:text-lg lg:text-xl xl:text-[1.375rem] leading-tight group-hover:text-gold-light transition-colors">{product.name}</span>
            <span aria-hidden="true" className="hidden sm:block md:hidden xl:block flex-1 min-w-2 border-b-2 border-dotted border-crema/20" />
            <span className="mt-0.5 sm:mt-0 md:mt-0.5 xl:mt-0 font-display text-base sm:text-xl md:text-lg xl:text-[1.375rem] text-gold-light whitespace-nowrap">{formatPrice(product.price)}</span>
          </span>
          <span className="mt-1 block text-sm text-crema/55 leading-relaxed line-clamp-2">
            {product.tag && (
              <span className="mr-2 inline-block rounded-full bg-crema/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-crema/80 align-[1px]">
                {product.tag}
              </span>
            )}
            {product.description}
          </span>
        </span>
      </button>
      <button
        onClick={() => addToCart(product)}
        aria-label={`Adicionar ${product.name} ao carrinho`}
        className="grid place-items-center w-10 h-10 flex-shrink-0 rounded-full border border-crema/20 hover:bg-crema hover:text-espresso transition-colors"
      >
        <Plus className="w-4 h-4" />
      </button>
    </li>
  )
}

// O cardápio completo, no formato de um cardápio impresso. `param` é a categoria aberta pelo link.
export default function MenuPage({ param, onViewDetails }) {
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(SECTIONS[0])

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    return products.filter((p) => !q || `${p.name} ${p.description} ${p.category}`.toLowerCase().includes(q))
  }, [query])

  // Abrir por uma categoria: rola até ela.
  useEffect(() => {
    if (param) document.getElementById(`cat-${param}`)?.scrollIntoView({ behavior: 'smooth' })
  }, [param])

  // Destaca na barra a categoria que está na tela.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.dataset.category)),
      { rootMargin: '-35% 0px -60% 0px' },
    )
    document.querySelectorAll('[data-category]').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [results])

  return (
    <div className="max-w-6xl mx-auto px-6 pt-36 pb-10">
      <a href="#menu" className="inline-flex items-center gap-2 text-sm text-crema/70 hover:text-crema transition-colors">
        <ArrowLeft className="w-4 h-4" /> Voltar ao início
      </a>

      <Reveal className="mt-10 text-center">
        <p className="text-gold uppercase tracking-[0.35em] text-xs font-semibold">Aroma Café</p>
        <h1 className="mt-4 font-display text-6xl md:text-8xl font-light tracking-[-0.03em]">
          Nosso <em className="text-gradient">cardápio</em>
        </h1>
        <div aria-hidden="true" className="mt-6 flex items-center justify-center gap-4 text-gold">
          <span className="h-px w-16 bg-gold/50" />✦<span className="h-px w-16 bg-gold/50" />
        </div>
      </Reveal>

      <div className="sticky top-[92px] z-30 -mx-6 mt-12 px-6 py-3 bg-espresso/85 backdrop-blur-xl border-y border-crema/10">
        <div className="flex flex-col md:flex-row md:items-center gap-3">
          <nav aria-label="Categorias" className="flex gap-2 overflow-x-auto [scrollbar-width:none] -mx-1 px-1">
            {SECTIONS.map((c) => (
              <button
                key={c}
                onClick={() => document.getElementById(`cat-${slugify(c)}`)?.scrollIntoView({ behavior: 'smooth' })}
                className={`whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-medium transition-colors ${
                  active === c ? 'bg-crema text-espresso' : 'text-crema/70 hover:text-crema border border-crema/10'
                }`}
              >
                {c}
              </button>
            ))}
          </nav>
          <label className="relative md:ml-auto md:w-72">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-crema/40" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar no cardápio..."
              className="w-full rounded-full border border-crema/15 bg-roast/80 pl-11 pr-4 py-2.5 text-sm text-crema placeholder:text-crema/35 focus:outline-none focus:border-gold/70"
            />
          </label>
        </div>
      </div>

      {SECTIONS.map((c, i) => {
        const items = results.filter((p) => p.category === c)
        if (!items.length) return null
        return (
          <section key={c} id={`cat-${slugify(c)}`} data-category={c} className="scroll-mt-48 pt-16">
            <Reveal>
              {/* No celular o título fica numa linha só: fonte menor, sem quebra, e o contador nunca é espremido. */}
              <div className="flex items-baseline gap-2.5 sm:gap-3 md:gap-5">
                <span className="shrink-0 font-display text-gold text-base md:text-lg">{String(i + 1).padStart(2, '0')}</span>
                <h2 className="whitespace-nowrap font-display text-[clamp(1.25rem,6.8vw,1.75rem)] leading-tight sm:text-4xl md:text-5xl font-light">{c}</h2>
                <span className="self-center min-w-4 flex-1 h-px bg-crema/10" />
                <span className="shrink-0 whitespace-nowrap text-xs md:text-sm text-crema/40">{items.length} itens</span>
              </div>
              <p className="mt-3 text-crema/55 italic font-display text-lg">{INTROS[c]}</p>
            </Reveal>
            <ul className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-x-14">
              {items.map((p) => (
                <Row key={p.id} product={p} onViewDetails={onViewDetails} />
              ))}
            </ul>
          </section>
        )
      })}

      {!results.length && (
        <p className="py-24 text-center text-xl text-crema/50 font-display italic">Nada encontrado para “{query}”.</p>
      )}

      <p className="mt-16 text-center text-sm text-crema/40">Preços em reais. Pergunte no balcão sobre opções com leite vegetal.</p>
    </div>
  )
}
