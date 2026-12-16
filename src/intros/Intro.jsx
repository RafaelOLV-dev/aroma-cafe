import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { useClock } from './useClock.js'

// Moldura das intros: ocupa a tela, toca a cena uma vez e chama onEnd.
export default function Intro({ scene: Scene, duration, caption, onEnd }) {
  const t = useClock(duration, onEnd)

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onEnd()
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onEnd])

  return (
    <motion.div
      exit={{ opacity: 0, scale: 1.06 }}
      transition={{ duration: 0.55, ease: 'easeInOut' }}
      onClick={onEnd}
      className="fixed inset-0 z-[95] flex flex-col items-center justify-center gap-6 bg-espresso px-4 cursor-pointer"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.35 }}
        className="w-full max-w-[min(860px,120svh)] overflow-hidden rounded-[2rem] border border-crema/10"
      >
        <Scene t={t} />
      </motion.div>
      <p className="font-display italic text-2xl md:text-3xl text-center text-crema">{caption}</p>
      <div className="w-40 h-0.5 rounded-full bg-crema/10 overflow-hidden">
        <div className="h-full bg-gold origin-left" style={{ transform: `scaleX(${t / duration})` }} />
      </div>
      <button
        onClick={onEnd}
        className="absolute bottom-6 right-6 rounded-full border border-crema/20 px-5 py-2.5 text-sm text-crema/70 hover:text-crema hover:bg-crema/10 transition-colors"
      >
        Pular
      </button>
    </motion.div>
  )
}
