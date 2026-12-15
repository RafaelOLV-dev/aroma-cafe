import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { HandHeart, Leaf, Sofa } from 'lucide-react'
import { brand } from '../data/site.js'
import Reveal from './Reveal.jsx'

const values = [
  { icon: Leaf, title: 'Origem consciente', text: 'Grãos de pequenos produtores brasileiros que respeitamos e valorizamos.' },
  { icon: HandHeart, title: 'Feito com as mãos', text: 'Cada bebida e lanche é preparado com carinho na nossa cozinha.' },
  { icon: Sofa, title: 'Um refúgio urbano', text: 'Um espaço para respirar, conversar ou simplesmente estar presente.' },
]

const stats = [
  { value: '12+', label: 'Origens de grãos' },
  { value: '100%', label: 'Feito na casa' },
  { value: '4.9', label: 'Avaliação média' },
]

export default function About() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], ['-12%', '12%'])

  return (
    <section id="sobre" ref={ref} className="relative bg-roast py-32 overflow-hidden">
      <div className="absolute -right-40 top-20 w-[500px] h-[500px] rounded-full bg-caramel/10 blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        <Reveal className="max-w-4xl">
          <div className="inline-flex items-center gap-3 rounded-full border border-crema/10 px-5 py-2 mb-8">
            <span className="w-2 h-2 rounded-full bg-caramel animate-pulse" />
            <span className="uppercase tracking-[0.3em] text-xs font-semibold text-crema/80">Desde {brand.since}</span>
          </div>
          <h2 className="font-display text-5xl md:text-7xl font-light tracking-[-0.03em] leading-[0.95]">
            Mais do que um café, <em className="text-gradient">um momento.</em>
          </h2>
        </Reveal>

        <div className="mt-20 grid lg:grid-cols-12 gap-16 items-center">
          <Reveal className="lg:col-span-7 relative">
            <div className="relative overflow-hidden rounded-[2rem] aspect-[4/3]">
              <motion.img
                style={{ y: imgY, scale: 1.25 }}
                src="images/interior.jpg"
                alt={`Interior da ${brand.fullName}`}
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>
            <motion.figure
              initial={{ opacity: 0, x: 40, rotate: 4 }}
              whileInView={{ opacity: 1, x: 0, rotate: -2 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="absolute -bottom-10 -right-4 md:-right-10 max-w-[290px] rounded-3xl bg-crema text-espresso p-7 shadow-2xl"
            >
              <blockquote className="font-display text-xl leading-snug">“Aqui o tempo parece passar mais devagar.”</blockquote>
              <figcaption className="text-sm text-espresso/60 mt-3">— Maria Clara, cliente desde o primeiro mês</figcaption>
            </motion.figure>
          </Reveal>

          <div className="lg:col-span-5 space-y-10">
            <Reveal delay={0.1} className="space-y-6 text-[17px] leading-relaxed text-crema/70">
              <p>
                A {brand.name} nasceu do desejo de criar um espaço onde as pessoas pudessem realmente{' '}
                <span className="text-crema font-medium">desacelerar</span>. Um lugar onde o aroma do café se mistura com boas
                conversas e momentos de tranquilidade.
              </p>
              <p>
                Selecionamos grãos de pequenos produtores brasileiros e preparamos cada bebida com atenção aos detalhes. Nossos
                lanches são feitos diariamente aqui na casa, com ingredientes frescos.
              </p>
            </Reveal>

            <div className="space-y-4">
              {values.map(({ icon: Icon, title, text }, i) => (
                <Reveal key={title} delay={0.15 + i * 0.1}>
                  <div className="group flex gap-5 rounded-3xl border border-crema/8 p-5 hover:border-caramel/40 hover:bg-crema/[0.03] transition-colors">
                    <span className="grid place-items-center w-12 h-12 rounded-2xl bg-caramel/15 text-caramel flex-shrink-0 group-hover:bg-caramel group-hover:text-espresso transition-colors">
                      <Icon className="w-5 h-5" />
                    </span>
                    <div>
                      <p className="font-medium text-crema">{title}</p>
                      <p className="text-crema/55 text-[15px] mt-1">{text}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-32 grid grid-cols-3 border-t border-crema/10">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.1} className="pt-10 text-center">
              <p className="font-display text-5xl md:text-7xl font-light text-gradient">{s.value}</p>
              <p className="mt-2 text-xs md:text-sm uppercase tracking-[0.25em] text-crema/50">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
