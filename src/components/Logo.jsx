import { brand } from '../data/site.js'
import CupIcon from './CupIcon.jsx'

export default function Logo({ className = '' }) {
  return (
    <a href="#inicio" className={`flex items-center gap-3 ${className}`}>
      <CupIcon className="w-12 h-12 flex-shrink-0" />
      <span className="leading-none">
        <span className="block font-display text-2xl font-semibold tracking-tight text-crema">{brand.name}</span>
        <span className="block text-[11px] uppercase tracking-[0.3em] text-latte/70 mt-1">{brand.tagline}</span>
      </span>
    </a>
  )
}
