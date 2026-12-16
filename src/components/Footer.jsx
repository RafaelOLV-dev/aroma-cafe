import { Clock, Instagram, MapPin } from 'lucide-react'
import { brand } from '../data/site.js'
import Logo from './Logo.jsx'
import Reveal from './Reveal.jsx'

export default function Footer() {
  return (
    <footer id="visite" className="relative overflow-hidden pt-32 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <Reveal className="text-center">
          <p className="text-gold uppercase tracking-[0.35em] text-xs font-semibold mb-6">— Venha nos visitar</p>
          <h2 className="font-display text-6xl md:text-9xl font-light tracking-[-0.04em] leading-[0.9]">
            Sua xícara <br />
            <em className="text-gradient">está esperando.</em>
          </h2>
        </Reveal>

        <div className="mt-24 grid md:grid-cols-3 gap-6">
          <Reveal className="rounded-3xl border border-crema/10 bg-roast p-8">
            <MapPin className="w-6 h-6 text-caramel" />
            <p className="mt-5 text-xs uppercase tracking-widest text-crema/40">Endereço</p>
            <p className="mt-2 font-display text-2xl">{brand.address}</p>
          </Reveal>
          <Reveal delay={0.1} className="rounded-3xl border border-crema/10 bg-roast p-8">
            <Clock className="w-6 h-6 text-caramel" />
            <p className="mt-5 text-xs uppercase tracking-widest text-crema/40">Horários</p>
            <ul className="mt-2 space-y-1">
              {brand.hours.map((h) => (
                <li key={h.days} className="flex justify-between text-crema/80">
                  <span>{h.days}</span>
                  <span className="text-crema">{h.time}</span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.2} className="rounded-3xl border border-crema/10 bg-roast p-8">
            <Instagram className="w-6 h-6 text-caramel" />
            <p className="mt-5 text-xs uppercase tracking-widest text-crema/40">Siga a gente</p>
            <p className="mt-2 font-display text-2xl">{brand.instagram}</p>
          </Reveal>
        </div>

        <div className="mt-20 pt-8 border-t border-crema/10 flex flex-col md:flex-row items-center justify-between gap-6 text-sm text-crema/40">
          <Logo />
          <div className="text-center md:text-right">
            <p>© {new Date().getFullYear()} {brand.fullName}. Feito com café.</p>
            <p className="mt-1 text-xs">Projeto demonstrativo: depoimentos, avaliações, números e dados do café são fictícios. Fotos ilustrativas.</p>
          </div>
        </div>
      </div>

      <p aria-hidden className="pointer-events-none select-none absolute -bottom-[0.25em] left-1/2 -translate-x-1/2 font-display font-semibold text-[28vw] leading-none text-crema/[0.03] whitespace-nowrap">
        {brand.name}
      </p>
    </footer>
  )
}
