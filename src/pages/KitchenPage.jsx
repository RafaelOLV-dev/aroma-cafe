import { kitchen } from '../data/paginas.js'
import Gallery from './Gallery.jsx'
import PageShell from './PageShell.jsx'

export default function KitchenPage() {
  return (
    <PageShell
      slug="feito-com-as-maos"
      image="images/paginas/maos-hero.jpg"
      eyebrow="Feito com as mãos"
      title="Nada aqui"
      highlight="sai pronto."
      lead="Da massa do croissant ao desenho no leite, tudo passa pelas mãos de alguém da nossa equipe. Veja como o seu pedido nasce."
    >
      <section className="max-w-7xl mx-auto px-6 py-20">
        <Gallery items={kitchen} />
        <div className="mt-14 text-center">
          <a href="#menu" className="inline-block rounded-full bg-gold px-10 py-4 font-semibold text-espresso hover:bg-gold-light transition-colors">
            Ver o menu
          </a>
        </div>
      </section>
    </PageShell>
  )
}
