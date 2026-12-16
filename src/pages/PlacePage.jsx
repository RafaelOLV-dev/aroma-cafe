import { Clock, MapPin } from 'lucide-react'
import { place } from '../data/paginas.js'
import { brand } from '../data/site.js'
import Gallery from './Gallery.jsx'
import PageShell from './PageShell.jsx'

export default function PlacePage() {
  return (
    <PageShell
      slug="refugio-urbano"
      image="images/hero.jpg"
      eyebrow="Um refúgio urbano"
      title="Você"
      highlight="chegou."
      lead="Puxe uma cadeira, escolha seu canto e fique o tempo que quiser."
    >
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="mb-14 flex flex-col md:flex-row gap-x-14 gap-y-5 text-lg">
          <p className="flex items-center gap-3">
            <MapPin className="w-5 h-5 text-gold flex-shrink-0" /> {brand.address}
          </p>
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 text-crema/75">
            <Clock className="w-5 h-5 text-gold flex-shrink-0" aria-hidden="true" />
            {brand.hours.map((h) => (
              <li key={h.days}>
                {h.days}, {h.time}
              </li>
            ))}
          </ul>
        </div>
        <Gallery items={place} />
      </section>
    </PageShell>
  )
}
