import { brand } from '../data/site.js'

export default function Logo({ className = '' }) {
  return (
    <a href="#inicio" className={`flex items-center gap-3 group ${className}`}>
      <span className="relative grid place-items-center w-11 h-11 rounded-2xl bg-gradient-to-br from-caramel-light to-caramel text-espresso shadow-[0_0_30px_-5px] shadow-caramel/60 transition-transform duration-500 group-hover:rotate-[-8deg]">
        <svg viewBox="0 0 32 32" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
          <path d="M6 13h15v5a7.5 7.5 0 0 1-15 0z" fill="currentColor" />
          <path d="M21 15h2a3 3 0 0 1 0 6h-2.5" />
          <path d="M11 4c-1 1.6 1 2.6 0 4.2M15.5 3c-1 1.6 1 2.6 0 4.2" opacity=".6" />
        </svg>
      </span>
      <span className="leading-none">
        <span className="block font-display text-2xl font-semibold tracking-tight">{brand.name}</span>
        <span className="block text-[11px] uppercase tracking-[0.3em] text-latte/70 mt-1">{brand.tagline}</span>
      </span>
    </a>
  )
}
