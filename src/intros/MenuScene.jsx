import { lerp, span } from './useClock.js'

const W = 230 // largura de uma página
const TOP = 72
const H = 306
const GOLD = '#c4924f'
const PAPER = '#f3e9dc'
const INK = '#8b6238'

// Linhas de um item: nome, pontinhos e preço. `p` (0 a 1) faz a linha "aparecer escrita".
function Item({ x, y, w, p, name = 0.45 }) {
  const shown = Math.max(0, Math.min(1, p))
  return (
    <g opacity={shown} transform={`translate(${x} ${y})`}>
      <rect width={w * name * shown} height="7" rx="3.5" fill={INK} />
      <path d={`M${w * name + 6} 5H${w - 34}`} stroke={INK} strokeWidth="2" strokeDasharray="1.5 4.5" opacity={shown * 0.6} />
      <rect x={w - 26} width="26" height="7" rx="3.5" fill={GOLD} />
    </g>
  )
}

function Section({ x, y, w, p, items = 3 }) {
  return (
    <g>
      <rect x={x} y={y} width={w * 0.38 * Math.max(0, Math.min(1, p * 2))} height="10" rx="5" fill={GOLD} />
      {Array.from({ length: items }, (_, i) => (
        <Item key={i} x={x} y={y + 24 + i * 20} w={w} p={p * 2.2 - 0.3 - i * 0.25} name={[0.5, 0.38, 0.44][i % 3]} />
      ))}
    </g>
  )
}

export default function MenuScene({ t }) {
  const open = span(t, 0.3, 1.25)
  const angle = open * Math.PI
  const cover = Math.cos(angle) // 1: fechado, -1: aberto
  const spine = lerp(400 - W / 2, 400, open)
  const write = span(t, 1.1, 2.05)
  const zoom = span(t, 2.05, 2.6)
  const lift = Math.sin(angle)

  return (
    <svg viewBox="0 0 800 450" className="block w-full">
      <defs>
        <linearGradient id="fold" x1="0" x2="1">
          <stop offset="0" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity=".18" />
        </linearGradient>
      </defs>
      <g transform={`translate(${lerp(400, 360, zoom)} ${lerp(225, 250, zoom)}) scale(${lerp(1, 1.55, zoom)}) translate(-400 -225)`}>
        {/* mesa de madeira */}
        <rect x="-200" y="-200" width="1200" height="850" fill="#5b3a20" />
        {[-40, 40, 120, 200, 280, 360, 440, 520].map((y) => (
          <path key={y} d={`M-200 ${y}H1000`} stroke="#4d2f19" strokeWidth="3" />
        ))}
        <path d="M-200 95Q200 88 1000 102M-200 300Q300 292 1000 310" stroke="#6b4526" strokeWidth="2" fill="none" />

        {/* xícara ao lado, vista de cima */}
        <g transform="translate(700 372)">
          <circle r="62" fill="#e9dcc8" />
          <circle r="40" fill="#fffaf0" />
          <circle r="32" fill="#7a4a26" />
          <path d="M-12 -4Q-14 -16 0 -10Q14 -16 12 -4Q8 8 0 14Q-8 8 -12 -4Z" fill="#f3e9dc" />
          <rect x="38" y="-8" width="28" height="16" rx="8" fill="#fffaf0" />
        </g>

        {/* sombra do cardápio */}
        <rect x={spine - (W * (1 - cover)) / 2 + 10} y={TOP + 14} width={W + (W * (1 - cover)) / 2} height={H} rx="12" fill="#2a170b" opacity=".5" />

        {/* página da direita, já com o cardápio impresso */}
        <g transform={`translate(${spine} ${TOP})`}>
          <rect x="4" y="4" width={W} height={H} rx="8" fill="#d9c7ad" />
          <rect width={W} height={H} rx="8" fill={PAPER} />
          <rect width="26" height={H} fill="url(#fold)" transform={`translate(26 0) scale(-1 1)`} />
          <text x={W / 2} y="38" textAnchor="middle" fontFamily="Fraunces, serif" fontStyle="italic" fontSize="24" fill={INK} opacity={write}>
            Cardápio
          </text>
          <path d={`M${W / 2 - 40} 52H${W / 2 + 40}`} stroke={GOLD} strokeWidth="2" opacity={write} />
          <Section x={26} y={72} w={W - 52} p={write * 1.6} />
          <Section x={26} y={160} w={W - 52} p={write * 1.6 - 0.45} />
          <Section x={26} y={248} w={W - 52} p={write * 1.6 - 0.9} items={2} />
        </g>

        {/* capa: gira em torno da lombada; aberta, mostra o verso (página da esquerda) */}
        <g transform={`translate(${spine} ${TOP}) scale(${cover} 1) skewY(${-lift * 7})`}>
          {cover > 0 ? (
            <g>
              <rect width={W} height={H} rx="10" fill="#3b2416" />
              <rect x="6" width="10" height={H} fill="#2b1a0f" />
              <rect x="22" y="16" width={W - 38} height={H - 32} rx="6" fill="none" stroke={GOLD} strokeWidth="2" />
              <rect x="30" y="24" width={W - 54} height={H - 48} rx="4" fill="none" stroke={GOLD} strokeWidth="1" opacity=".5" />
              <g transform={`translate(${W / 2 + 6} 118)`} fill={GOLD}>
                <path d="M-8 -34q-6 -9 0 -17M2 -36q-6 -9 0 -17" stroke={GOLD} strokeWidth="3" fill="none" strokeLinecap="round" />
                <path d="M-24 -22H20V-6Q20 12 -2 12T-24 -6Z" />
                <path d="M19 -18Q32 -18 31 -8T17 2" stroke={GOLD} strokeWidth="5" fill="none" />
                <rect x="-30" y="16" width="56" height="5" rx="2.5" />
              </g>
              <text x={W / 2 + 6} y="186" textAnchor="middle" fontFamily="Fraunces, serif" fontWeight="600" fontSize="40" fill={GOLD}>
                Aroma
              </text>
              <text x={W / 2 + 6} y="212" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="11" letterSpacing="5" fill={GOLD} opacity=".85">
                CARDÁPIO
              </text>
            </g>
          ) : (
            <g transform={`translate(${W} 0) scale(-1 1)`}>
              <rect width={W} height={H} rx="8" fill="#eadcc6" />
              <rect x={W - 26} width="26" height={H} fill="url(#fold)" />
              <Section x={26} y={40} w={W - 52} p={write * 1.6 - 0.2} />
              <Section x={26} y={128} w={W - 52} p={write * 1.6 - 0.65} />
              <Section x={26} y={216} w={W - 52} p={write * 1.6 - 1.1} items={3} />
            </g>
          )}
        </g>
      </g>
    </svg>
  )
}
