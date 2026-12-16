import { useEffect, useState } from 'react'

// Relógio da cena, em segundos. Cada intro é desenhada só a partir deste tempo.
export function useClock(duration, onEnd) {
  const [t, setT] = useState(0)

  useEffect(() => {
    let frame
    let start
    const tick = (now) => {
      start ??= now
      const elapsed = (now - start) / 1000
      setT(Math.min(elapsed, duration))
      if (elapsed < duration) frame = requestAnimationFrame(tick)
      else onEnd()
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [duration, onEnd])

  return t
}

export const clamp = (v, a = 0, b = 1) => Math.min(Math.max(v, a), b)
export const ease = (p) => (p < 0.5 ? 2 * p * p : 1 - (-2 * p + 2) ** 2 / 2)
export const lerp = (a, b, p) => a + (b - a) * p
// Progresso de 0 a 1 entre dois momentos da cena, já suavizado.
export const span = (t, from, to) => ease(clamp((t - from) / (to - from)))
