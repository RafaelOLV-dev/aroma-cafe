import { clamp, lerp, span } from './useClock.js'
import Picker, { basketShake } from './Picker.jsx'

const BASKET = [402, 284] // boca do cesto
const PICKS = [
  [466, 206],
  [474, 246],
  [458, 170],
]
const START = 0.25
const CYCLE = 1.3
// Momentos de cada colheita, em segundos: chega no fruto, puxa, volta e solta.
const GRAB = 0.5
const PULL = 0.64
const DROP = 1.1

const CLUSTERS = [
  [560, 210, 96], [505, 215, 56], [625, 225, 66], [540, 145, 62], [605, 150, 58], [510, 280, 54], [580, 300, 72], [640, 295, 48],
]
const LEAVES = [
  [488, 190, -30], [520, 160, 20], [560, 120, -10], [600, 130, 30], [640, 180, 50], [660, 240, 80], [530, 230, -40], [575, 200, 15],
  [610, 240, -25], [500, 260, 35], [545, 290, -15], [600, 310, 30], [640, 300, -35], [560, 250, 60], [520, 310, 10], [590, 165, -50],
]
const CHERRIES = [
  [512, 188], [524, 196], [552, 150], [564, 158], [598, 178], [610, 186], [640, 214], [548, 232], [560, 240], [592, 262],
  [604, 270], [524, 268], [536, 276], [570, 318], [582, 324], [632, 276],
]

// Onde cada fruto fica no cesto: o monte cresce do fundo para o topo.
const PILE = [
  [374, 291], [388, 289], [402, 291], [415, 288], [427, 291], [381, 285], [395, 283], [409, 284], [421, 283],
  [388, 278], [402, 277], [414, 278], [377, 281], [428, 283], [396, 272], [408, 271], [385, 274], [419, 274],
]

function Cherry({ x, y, r = 7 }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill="#c0392b" />
      <circle cx={x - r * 0.3} cy={y - r * 0.35} r={r * 0.28} fill="#f0a08f" />
    </g>
  )
}

export default function HarvestScene({ t }) {
  const time = t - START
  const n = clamp(Math.floor(time / CYCLE), 0, PICKS.length - 1)
  const c = time < 0 ? 0 : time - n * CYCLE // tempo dentro da colheita atual
  const target = PICKS[n]
  const there = span(c, 0, GRAB)
  const back = span(c, PULL, DROP)
  const reach = there * (1 - back)
  const pull = Math.sin(clamp((c - GRAB) / (PULL - GRAB)) * Math.PI) * 5
  const from = [BASKET[0] - 6, BASKET[1] - 12]
  // vai por cima e volta por baixo, em arco, como um gesto de verdade
  const arc = Math.sin(reach * Math.PI) * (c < PULL ? -16 : 12)
  const hand = [lerp(from[0], target[0] - 14, reach) - pull, lerp(from[1], target[1] + 2, reach) + arc * 0.7]
  const holding = c > GRAB && c < DROP
  const picked = time < 0 ? 0 : n + (c > GRAB ? 1 : 0)
  const dropped = time < 0 ? 0 : n + (c >= DROP + 0.12 ? 1 : 0)
  const fall = clamp((c - DROP) / 0.12)
  // o galho puxa junto e balança depois que o fruto sai
  const since = c - PULL
  const shake = since > 0 ? Math.sin(since * 26) * 4 * Math.exp(-since * 6) : -pull * 0.5
  // olha para o fruto ao apanhar e para o cesto ao soltar
  const look = lerp(9, (target[1] - 215) * 0.16 - 2, reach)

  return (
    <svg viewBox="0 0 800 450" className="block w-full">
      <rect width="800" height="450" fill="#f2d7a6" />
      <circle cx="150" cy={lerp(118, 96, t / 4.2)} r="46" fill="#fbf0d9" />
      <path d="M0 250Q130 150 290 225T560 190T800 230V450H0Z" fill="#b9b873" />
      <path d="M0 300Q190 220 380 285T800 270V450H0Z" fill="#8fa055" />
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <circle key={i} cx={30 + i * 34} cy={316 - Math.sin(i / 2.2) * 14} r="15" fill="#6f8a45" />
      ))}
      <path d="M0 372Q400 338 800 372V450H0Z" fill="#7a4d2b" />
      <path d="M0 392Q400 360 800 392V450H0Z" fill="#693f22" />

      {/* pé de café */}
      <g transform={`translate(${shake} 0)`}>
        <path d="M572 385C568 320 576 260 570 190" stroke="#5b3a20" strokeWidth="13" fill="none" strokeLinecap="round" />
        {CLUSTERS.map(([x, y, r]) => (
          <circle key={`${x}${y}`} cx={x} cy={y} r={r} fill="#4c6f37" />
        ))}
        {LEAVES.map(([x, y, a]) => (
          <g key={`${x}${y}`} transform={`translate(${x} ${y}) rotate(${a})`}>
            <ellipse rx="25" ry="11" fill="#6b9148" />
            <path d="M-20 0H20" stroke="#4c6f37" strokeWidth="2" />
          </g>
        ))}
        {CHERRIES.map(([x, y]) => (
          <Cherry key={`${x}${y}`} x={x} y={y} />
        ))}
        {PICKS.map(([x, y], i) => (
          <g key={y}>
            <path d={`M${x + 42} ${y + 6}Q${x + 20} ${y - 12} ${x} ${y - 8}`} stroke="#5b3a20" strokeWidth="4" fill="none" strokeLinecap="round" />
            <ellipse cx={x + 24} cy={y - 14} rx="17" ry="8" fill="#6b9148" transform={`rotate(-20 ${x + 24} ${y - 14})`} />
            {i >= picked && <Cherry x={x} y={y} r={10} />}
          </g>
        ))}
      </g>

      <path d="M520 284Q486 262 450 264" stroke="#5b3a20" strokeWidth="5" fill="none" strokeLinecap="round" />
      <ellipse cx="482" cy="254" rx="19" ry="8" fill="#6b9148" transform="rotate(14 482 254)" />

      <Picker t={t} hand={hand} reach={reach} look={look} sway={shake * 0.6} basket={basketShake(c - DROP - 0.1)}>
        <path d="M362 290H438L434 300H366Z" fill="#6b4526" />
        {Array.from({ length: 6 + dropped * 4 }, (_, i) => (
          <Cherry key={i} x={PILE[i][0]} y={PILE[i][1]} r={8} />
        ))}
        <path d="M360 294H440Q440 330 428 346Q400 356 372 346Q360 330 360 294Z" fill="#b9803f" />
        <path d="M363 310Q400 318 437 310M367 326Q400 334 433 326M379 300Q380 326 386 349M400 302V352M421 300Q420 326 414 349" stroke="#8e5d2a" strokeWidth="3" fill="none" />
        <rect x="354" y="288" width="92" height="11" rx="5.5" fill="#d09a55" />
        {fall > 0 && fall < 1 && <Cherry x={BASKET[0]} y={lerp(BASKET[1] - 10, BASKET[1] + 2, fall)} r={10} />}
      </Picker>
      {holding && <Cherry x={hand[0] + 15} y={hand[1] + 1} r={10} />}
    </svg>
  )
}
