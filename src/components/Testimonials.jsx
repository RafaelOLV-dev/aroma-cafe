import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion'
import { testimonials } from '../data/testimonials.js'

const SECONDS = 5.5

// Cantos da foto, na ordem em que os comentários aparecem. O primeiro é embaixo à direita.
const SPOTS = [
  { place: '-bottom-10 -right-4 md:-right-10', rotate: -2, x: 40 },
  { place: '-top-8 -left-3', rotate: 2, x: -40 },
  { place: '-top-8 -right-4 md:-right-10', rotate: 2, x: 40 },
  { place: '-bottom-10 -left-3', rotate: -2, x: -40 },
]

// Comentários que se revezam sobre a foto. Pausa com o cursor em cima, para dar tempo de ler.
export default function Testimonials() {
  const ref = useRef(null)
  const inView = useInView(ref, { amount: 0.4 })
  const reduceMotion = useReducedMotion()
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (!inView || paused) return
    const timer = setTimeout(() => setIndex((i) => i + 1), SECONDS * 1000)
    return () => clearTimeout(timer)
  }, [index, inView, paused])

  const { quote, author, detail } = testimonials[index % testimonials.length]
  const { place, rotate, x } = SPOTS[index % SPOTS.length]
  const away = reduceMotion ? { opacity: 0, rotate } : { opacity: 0, x, rotate: -rotate * 2 }

  return (
    <div ref={ref} className="pointer-events-none absolute inset-0">
      <AnimatePresence mode="wait">
        <motion.figure
          key={index}
          initial={away}
          animate={inView ? { opacity: 1, x: 0, rotate } : away}
          exit={{ ...away, transition: { duration: 0.5, ease: 'easeIn' } }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          className={`pointer-events-auto absolute ${place} w-[260px] md:w-[290px] rounded-3xl bg-crema text-espresso p-6 md:p-7 shadow-2xl`}
        >
          <blockquote className="font-display text-xl leading-snug">“{quote}”</blockquote>
          <figcaption className="text-sm text-espresso/60 mt-3">
            — {author}, {detail}
          </figcaption>
        </motion.figure>
      </AnimatePresence>
    </div>
  )
}
