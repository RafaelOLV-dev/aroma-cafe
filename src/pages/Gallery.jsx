import Reveal from '../components/Reveal.jsx'

export default function Gallery({ items }) {
  return (
    <div className="columns-1 sm:columns-2 lg:columns-3 gap-6">
      {items.map((item, i) => (
        <Reveal key={item.title} delay={(i % 3) * 0.08} className="break-inside-avoid mb-6">
          <figure className="group relative overflow-hidden rounded-[2rem]">
            <img
              src={item.image}
              alt={item.title}
              className="w-full max-h-[560px] object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-espresso/90 via-espresso/10 to-transparent" />
            <figcaption className="absolute inset-x-0 bottom-0 p-6">
              <span className="block font-display text-2xl">{item.title}</span>
              <span className="block mt-1 text-sm text-crema/75">{item.text}</span>
            </figcaption>
          </figure>
        </Reveal>
      ))}
    </div>
  )
}
