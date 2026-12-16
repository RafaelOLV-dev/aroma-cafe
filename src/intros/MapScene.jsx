import { clamp, lerp, span } from './useClock.js'

const ROUTE = 'M90 430V305Q90 280 115 280H355Q380 280 380 255V195Q380 170 405 170H615Q640 170 640 145V134'
const END = [640, 114]

let route
const pointAt = (p) => {
  if (!route) {
    route = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    route.setAttribute('d', ROUTE)
    route.total = route.getTotalLength()
  }
  return route.getPointAtLength(clamp(p) * route.total)
}

const STREETS = 'M90 0V450M235 0V450M380 0V450M520 0V330M640 0V300M0 60H800M0 170H800M0 280H700M0 385H470'
const BLOCKS = [
  [112, 82, 100, 66], [257, 82, 100, 66], [402, 82, 96, 66], [112, 192, 100, 66], [402, 192, 96, 66], [542, 192, 76, 66],
  [112, 302, 100, 62], [257, 302, 100, 62], [662, 82, 118, 66], [0, 82, 68, 66], [0, 192, 68, 66], [0, 302, 68, 62], [542, 82, 60, 66],
]
const TREES = [[278, 212], [304, 236], [332, 210], [330, 242], [282, 244], [306, 206]]

export default function MapScene({ t }) {
  const p = span(t, 0.55, 3.35)
  const car = pointAt(p)
  const ahead = pointAt(p + 0.012)
  const behind = pointAt(p - 0.012)
  const angle = (Math.atan2(ahead.y - behind.y, ahead.x - behind.x) * 180) / Math.PI
  const arrived = span(t, 3.3, 3.65)

  // começa mostrando o mapa todo, depois a câmera acompanha o carro
  const zoom = lerp(1, 1.55, span(t, 0.35, 1.2))
  const cx = clamp(car.x, 400 / zoom, 800 - 400 / zoom)
  const cy = clamp(car.y, 225 / zoom, 450 - 225 / zoom)
  const bounce = Math.abs(Math.sin(t * 3.4)) * 7 * (1 - arrived) + Math.sin(arrived * Math.PI) * 14

  return (
    <svg viewBox="0 0 800 450" className="block w-full">
      <g transform={`translate(400 225) scale(${zoom}) translate(${-cx} ${-cy})`}>
        <rect width="800" height="450" fill="#f1e2c6" />
        <path d={STREETS} stroke="#dcc49a" strokeWidth="35" fill="none" />
        <path d={STREETS} stroke="#fffaf0" strokeWidth="29" fill="none" />
        {BLOCKS.map(([x, y, w, h], i) => (
          <g key={`${x}${y}`}>
            <rect x={x} y={y} width={w} height={h} rx="9" fill="#e6d0a6" />
            <rect x={x + 9} y={y + 9} width={w * 0.38} height={h - 18} rx="4" fill={['#d8b27c', '#cf9a6b', '#dcbf8d'][i % 3]} />
            <rect x={x + w * 0.52} y={y + 9} width={w * 0.38} height={h * 0.36} rx="4" fill={['#cf9a6b', '#dcbf8d', '#c98a62'][i % 3]} />
            <rect x={x + w * 0.52} y={y + h * 0.58} width={w * 0.38} height={h * 0.28} rx="4" fill="#d8b27c" />
          </g>
        ))}
        <rect x="257" y="192" width="100" height="66" rx="9" fill="#a5b76b" />
        {TREES.map(([x, y]) => (
          <circle key={`${x}${y}`} cx={x} cy={y} r="11" fill="#6f8a45" />
        ))}
        {/* praia e mar */}
        <path d="M455 450Q480 330 610 318T800 262V450Z" fill="#f3d492" />
        <path d="M492 450Q520 360 632 348T800 298V450Z" fill="#83bcc6" />
        {[0, 1, 2].map((i) => (
          <path key={i} d={`M${590 + i * 62 + Math.sin(t * 2 + i) * 7} ${402 - i * 22}q10 -8 20 0t20 0`} stroke="#d8eef0" strokeWidth="4" fill="none" strokeLinecap="round" />
        ))}
        <text x="622" y="424" fill="#f4fbfb" fontSize="21" fontStyle="italic" fontFamily="Fraunces, serif">Praia de Itaipu</text>

        {/* caminho: tracejado à frente, cheio por onde já passou */}
        <path d={ROUTE} stroke="#c4924f" strokeWidth="6" fill="none" strokeLinecap="round" strokeDasharray="3 13" />
        <path d={ROUTE} pathLength="1" stroke="#c4924f" strokeWidth="8" fill="none" strokeLinecap="round" strokeDasharray={`${p} 2`} opacity={p > 0.002 ? 1 : 0} />

        {/* destino: a cafeteria */}
        {arrived > 0 && <circle cx={END[0]} cy={END[1]} r={lerp(8, 60, arrived)} fill="none" stroke="#b8402a" strokeWidth="5" opacity={1 - arrived} />}
        <ellipse cx={END[0]} cy={END[1] + 1} rx="13" ry="5" fill="#6b4526" opacity=".35" />
        <g transform={`translate(${END[0]} ${END[1] - bounce}) scale(${lerp(1, 1.08, arrived)})`}>
          <path d="M0 0C-10 -18 -28 -28 -28 -48A28 28 0 0 1 28 -48C28 -28 10 -18 0 0Z" fill="#b8402a" />
          <circle cy="-48" r="19" fill="#fffaf0" />
          <path d="M-10 -53H7V-46Q7 -38 -1.5 -38T-10 -46ZM7 -51Q14 -51 13 -46T6 -43" fill="#8b6238" stroke="#8b6238" strokeWidth="2" />
        </g>

        <g opacity={arrived} transform={`translate(${lerp(668, 680, arrived)} 50)`}>
          <rect width="108" height="34" rx="17" fill="#2b1e15" />
          <text x="54" y="22" textAnchor="middle" fill="#f3e9dc" fontSize="13" fontWeight="600" fontFamily="Inter, sans-serif">Rua Quatro, 286</text>
        </g>

        {/* carro visto de cima */}
        <g transform={`translate(${car.x} ${car.y}) rotate(${angle})`}>
          <rect x="-20" y="-9" width="42" height="22" rx="8" fill="#6b4526" opacity=".25" />
          {[-12, 9].map((x) => [-13, 9].map((y) => <rect key={`${x}${y}`} x={x} y={y} width="9" height="4" rx="2" fill="#2b1e15" />))}
          <rect x="-21" y="-11" width="42" height="22" rx="8" fill="#2f7f8c" />
          <rect x="-9" y="-8" width="18" height="16" rx="4" fill="#3b98a6" />
          <path d="M9 -8Q14 0 9 8L5 6V-6Z" fill="#d8eef0" />
          <path d="M-9 -7Q-13 0 -9 7L-6 5V-5Z" fill="#d8eef0" />
          <circle cx="19" cy="-7" r="2.3" fill="#fbe7a8" />
          <circle cx="19" cy="7" r="2.3" fill="#fbe7a8" />
        </g>
      </g>
    </svg>
  )
}
