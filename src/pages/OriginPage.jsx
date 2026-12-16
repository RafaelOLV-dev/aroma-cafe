import Reveal from '../components/Reveal.jsx'
import { coffee } from '../data/paginas.js'
import PageShell from './PageShell.jsx'

const heading = 'font-display text-4xl md:text-6xl font-light tracking-[-0.03em] leading-none'

export default function OriginPage() {
  return (
    <PageShell
      slug="origem"
      image="images/paginas/origem-hero.jpg"
      eyebrow="Origem consciente"
      title="Da serra"
      highlight="para a xícara."
      lead="Nosso café vem da Mantiqueira de Minas, terra de montanha, noites frias e colheita feita à mão. A região tem Denominação de Origem reconhecida desde 2020."
    >
      <section className="max-w-7xl mx-auto px-6 py-20">
        <Reveal>
          <h2 className={heading}>O café da casa</h2>
          <dl className="mt-10 grid grid-cols-2 lg:grid-cols-3 border-t border-l border-crema/10">
            {coffee.facts.map(([label, value]) => (
              <div key={label} className="border-r border-b border-crema/10 p-5 md:p-8">
                <dt className="text-xs uppercase tracking-widest text-crema/50">{label}</dt>
                <dd className="mt-2 font-display text-xl md:text-3xl">{value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-12 gap-14">
        <div className="lg:col-span-7">
          <Reveal>
            <h2 className={heading}>
              Notas de <em className="text-gradient">sabor</em>
            </h2>
            <p className="mt-5 text-crema/65 text-lg">O que procurar no próximo gole.</p>
          </Reveal>
          <ul className="mt-10 divide-y divide-crema/10">
            {coffee.notes.map((note, i) => (
              <li key={note.name}>
                <Reveal delay={i * 0.08} className="flex items-center gap-6 py-6">
                  <span className="w-12 h-12 flex-shrink-0 rounded-full" style={{ background: note.color }} />
                  <span>
                    <span className="block font-display text-2xl md:text-3xl">{note.name}</span>
                    <span className="block mt-1 text-crema/65">{note.text}</span>
                  </span>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>

        <Reveal delay={0.15} className="lg:col-span-5 self-start rounded-[2rem] border border-crema/10 bg-roast p-8 md:p-10">
          <h3 className="font-display text-3xl">Na boca</h3>
          <ul className="mt-8 space-y-7">
            {coffee.profile.map(([label, level]) => (
              <li key={label} className="flex items-center justify-between gap-4">
                <span className="text-crema/80">{label}</span>
                <span className="flex gap-2" role="img" aria-label={`${level} de 5`}>
                  {[1, 2, 3, 4, 5].map((n) => (
                    <span key={n} className={`w-5 h-5 rounded-full ${n <= level ? 'bg-gold' : 'bg-crema/10'}`} />
                  ))}
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-10 pt-6 border-t border-crema/10 text-sm text-crema/65 leading-relaxed">
            Fica ótimo na prensa francesa ou coado. Se preferir com leite, peça o flat white.
          </p>
        </Reveal>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-20">
        <Reveal>
          <h2 className={heading}>O caminho do grão</h2>
        </Reveal>
        <ol className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {coffee.steps.map((step, i) => (
            <li key={step.title}>
              <Reveal delay={i * 0.1}>
                <img src={step.image} alt={step.title} className="w-full aspect-[4/5] object-cover rounded-[1.75rem]" />
                <h3 className="mt-5 font-display text-2xl">
                  <span className="text-gold">{i + 1}.</span> {step.title}
                </h3>
                <p className="mt-2 text-crema/65 leading-relaxed">{step.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>
    </PageShell>
  )
}
