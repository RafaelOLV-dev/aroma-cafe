import { useEffect, useRef } from 'react'

// Ajustes da fumaça (medidas em px, tempos em segundos).
const WIDTH = 72
const HEIGHT = 54
const LIFE = 2.6 // tempo até sumir: maior = mais lenta
const RISE = 40 // altura que alcança
const RATE = 60 // partículas por segundo em cada fio
const OPACITY = 0.27
const COLOR = '226, 203, 172'

// Cada fio sai de um ponto da xícara e segue o outro de perto, com um pequeno atraso.
const WISPS = [
  { x: -2.5, seed: 0, strength: 1 },
  { x: 2.5, seed: 0.8, strength: 0.7 },
]

// Soma de ondas com períodos que não se encaixam: varia sempre, sem repetir um ciclo visível.
const drift = (t, s) => Math.sin(t * 1.7 + s) * 0.5 + Math.sin(t * 2.9 + s * 2.3) * 0.32 + Math.sin(t * 4.7 + s * 0.7) * 0.18

function makeSprite() {
  const c = document.createElement('canvas')
  c.width = c.height = 64
  const g = c.getContext('2d')
  const fill = g.createRadialGradient(32, 32, 0, 32, 32, 32)
  fill.addColorStop(0, `rgba(${COLOR}, 1)`)
  fill.addColorStop(0.45, `rgba(${COLOR}, 0.45)`)
  fill.addColorStop(1, `rgba(${COLOR}, 0)`)
  g.fillStyle = fill
  g.fillRect(0, 0, 64, 64)
  return c
}

export default function Steam({ active, className = '' }) {
  const canvasRef = useRef(null)
  const activeRef = useRef(active)
  const startRef = useRef(() => {})

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const sprite = makeSprite()
    canvas.width = WIDTH * dpr
    canvas.height = HEIGHT * dpr

    let particles = []
    let frame = 0
    let last = 0
    let time = Math.random() * 100
    let pending = 0
    let flow = 0 // abre e fecha aos poucos, para a fumaça não começar nem parar de repente

    const tick = (now) => {
      const dt = Math.min((now - last) / 1000, 0.05)
      last = now
      time += dt
      flow += ((activeRef.current ? 1 : 0) - flow) * Math.min(dt * 3.5, 1)

      pending += dt * RATE
      while (pending >= 1) {
        pending -= 1
        const born = time - pending / RATE
        if (flow > 0.03) {
          for (const w of WISPS) {
            particles.push({
              born,
              x: w.x + drift(born * 0.6, w.seed + 9) * 1.2,
              curl: drift(born * 1.9, w.seed),
              // o fio engrossa e afina sozinho, como vapor de verdade
              alpha: flow * w.strength * (0.7 + 0.3 * drift(born * 0.8, w.seed + 5)),
            })
          }
        }
      }
      particles = particles.filter((p) => time - p.born < LIFE)

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, WIDTH, HEIGHT)
      const breeze = drift(time * 0.35, 2) * 3
      for (const p of particles) {
        const age = (time - p.born) / LIFE
        const x = WIDTH / 2 + p.x + p.curl * 8 * age ** 0.9 + breeze * age * age
        const y = HEIGHT - 1 - RISE * (1 - (1 - age) ** 1.35)
        const r = 1.4 + 5.5 * age ** 1.2
        ctx.globalAlpha = Math.max(0, p.alpha * OPACITY * Math.min(age / 0.08, 1) * (1 - age) ** 2)
        ctx.drawImage(sprite, x - r, y - r, r * 2, r * 2)
      }

      if (activeRef.current || particles.length) frame = requestAnimationFrame(tick)
      else frame = 0
    }

    startRef.current = () => {
      if (frame || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      last = performance.now()
      frame = requestAnimationFrame(tick)
    }
    return () => {
      cancelAnimationFrame(frame)
      frame = 0
    }
  }, [])

  useEffect(() => {
    activeRef.current = active
    if (active) startRef.current()
  }, [active])

  return <canvas ref={canvasRef} aria-hidden="true" className={className} style={{ width: WIDTH, height: HEIGHT }} />
}
