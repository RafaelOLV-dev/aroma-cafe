import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { values } from '../data/paginas.js'

const ease = [0.22, 1, 0.36, 1]

// Estrutura comum das páginas internas: capa, conteúdo e convite para as outras duas.
export default function PageShell({ slug, image, eyebrow, title, highlight, lead, children }) {
  return (
    <>
      <section className="relative min-h-[78svh] flex items-end overflow-hidden">
        <img src={image} alt="" className="absolute inset-x-0 top-0 w-full h-[calc(100%-3px)] object-cover origin-bottom animate-kenburns" />
        <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/60 to-espresso/50" />
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease }}
          className="relative w-full max-w-7xl mx-auto px-6 pt-36 pb-16"
        >
          <a href="#sobre" className="inline-flex items-center gap-2 text-sm text-crema/80 hover:text-crema transition-colors">
            <ArrowLeft className="w-4 h-4" /> Voltar ao início
          </a>
          <p className="mt-10 text-gold-light uppercase tracking-[0.35em] text-xs font-semibold">— {eyebrow}</p>
          <h1 className="mt-5 font-display text-5xl md:text-8xl font-light tracking-[-0.03em] leading-[0.95]">
            {title} <em className="text-gradient">{highlight}</em>
          </h1>
          <p className="mt-6 max-w-2xl text-lg md:text-xl text-crema/80 leading-relaxed">{lead}</p>
        </motion.div>
      </section>

      {children}

      <nav aria-label="Outras páginas" className="max-w-7xl mx-auto px-6 pt-12 grid md:grid-cols-2 gap-6">
        {values
          .filter((v) => v.slug !== slug)
          .map((v) => (
            <a
              key={v.slug}
              href={`#/${v.slug}`}
              className="group flex items-center justify-between gap-6 rounded-3xl border border-crema/10 bg-roast p-8 hover:border-gold/50 transition-colors"
            >
              <span>
                <span className="block text-xs uppercase tracking-widest text-crema/50">Conheça também</span>
                <span className="block mt-2 font-display text-3xl">{v.title}</span>
              </span>
              <ArrowRight className="w-6 h-6 flex-shrink-0 text-gold transition-transform group-hover:translate-x-1.5" />
            </a>
          ))}
      </nav>
    </>
  )
}
