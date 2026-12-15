import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown, MapPin, Star } from 'lucide-react'
import { brand } from '../data/site.js'

const ease = [0.22, 1, 0.36, 1]

function Words({ text, delay = 0, className = '' }) {
  return text.split(' ').map((word, i) => (
    <span key={i} className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom">
      <motion.span
        className={`inline-block ${className}`}
        initial={{ y: '110%' }}
        animate={{ y: 0 }}
        transition={{ duration: 1.1, ease, delay: delay + i * 0.08 }}
      >
        {word}&nbsp;
      </motion.span>
    </span>
  ))
}

export default function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '40%'])
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  return (
    <section id="inicio" ref={ref} className="relative h-[100svh] min-h-[640px] flex items-center justify-center overflow-hidden">
      <motion.div style={{ y: bgY }} className="absolute inset-0">
        <img
          src="images/hero.jpg"
          alt=""
          className="w-full h-full object-cover animate-kenburns"
          fetchPriority="high"
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-b from-espresso/70 via-espresso/50 to-espresso" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,var(--color-espresso)_85%)]" />
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[500px] rounded-full bg-caramel/20 blur-[140px]" />

      <motion.div style={{ y: contentY, opacity: fade }} className="relative z-10 text-center px-6 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="inline-flex items-center gap-2 rounded-full border border-crema/15 bg-crema/5 backdrop-blur-md px-5 py-2 mb-10 text-sm text-crema/85"
        >
          <MapPin className="w-4 h-4 text-caramel" />
          {brand.address}
          <span className="w-1 h-1 rounded-full bg-crema/40 mx-1" />
          <Star className="w-4 h-4 fill-caramel text-caramel" /> 4.9
        </motion.div>

        <h1 className="font-display font-light text-[clamp(3.2rem,10vw,8.5rem)] leading-[0.92] tracking-[-0.03em]">
          <span className="block">
            <Words text="Um refúgio" delay={0.4} />
          </span>
          <span className="block italic font-normal">
            <Words text="para o seu dia" delay={0.6} className="text-gradient" />
          </span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.2, ease }}
          className="mt-8 text-lg md:text-xl text-crema/75 max-w-xl mx-auto leading-relaxed"
        >
          Café especial, lanches artesanais e momentos de calma em cada xícara.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.4, ease }}
          className="mt-12 flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href="#menu"
            className="group relative overflow-hidden rounded-full bg-caramel px-10 py-4 font-semibold text-espresso shadow-[0_10px_60px_-10px] shadow-caramel/70 transition-transform active:scale-95"
          >
            <span className="relative z-10">Explorar o Menu</span>
            <span className="absolute inset-0 -translate-x-full bg-caramel-light transition-transform duration-500 group-hover:translate-x-0" />
          </a>
          <a
            href="#sobre"
            className="rounded-full border border-crema/25 px-10 py-4 font-medium text-crema backdrop-blur-sm hover:bg-crema/10 transition-colors"
          >
            Nossa história
          </a>
        </motion.div>
      </motion.div>

      {/* vapor */}
      <div className="pointer-events-none absolute bottom-28 left-1/2 -translate-x-1/2 flex gap-4">
        {[0, 1.1, 2.2].map((d) => (
          <span
            key={d}
            className="block w-3 h-16 rounded-full bg-crema/30 blur-md animate-steam"
            style={{ animationDelay: `${d}s` }}
          />
        ))}
      </div>

      <motion.a
        href="#menu"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-xs uppercase tracking-[0.3em] text-crema/50 hover:text-crema"
      >
        Role
        <motion.span animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.8 }}>
          <ArrowDown className="w-4 h-4" />
        </motion.span>
      </motion.a>
    </section>
  )
}
