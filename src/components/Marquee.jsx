const items = ['Café especial', 'Grãos brasileiros', 'Feito na hora', 'Fermentação natural', 'Torra artesanal', 'Lanches da casa']

export default function Marquee() {
  const row = [...items, ...items]
  return (
    // Inclinada 1°: a ponta direita sobe cerca de 1% da largura da tela, então a margem acompanha a largura.
    <div className="relative mt-[calc(1vw+12px)] border-y border-crema/10 bg-roast py-6 overflow-hidden -rotate-1 scale-105">
      <div className="flex w-max animate-marquee">
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-10 pr-10 font-display text-3xl md:text-4xl italic text-crema/85 whitespace-nowrap">
            {t}
            <span className="text-gold not-italic text-2xl">✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}
