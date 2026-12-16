import { clamp, lerp, span } from './useClock.js'

const CUP = { x: 400, top: 298, bottom: 384 }

export default function PourScene({ t }) {
  const arrive = span(t, 0, 0.55)
  const leave = span(t, 2.85, 3.4)
  const tilt = span(t, 0.4, 0.8) * (1 - span(t, 2.6, 2.95)) * 20
  const pouring = t > 0.72 && t < 2.75
  const water = span(t, 0.72, 0.9)
  // o pó encharca, o café pinga e a xícara enche
  const inFilter = span(t, 0.8, 1.5) * (1 - span(t, 2.7, 3.5))
  const dripping = t > 1.05 && t < 3.55
  const fill = clamp((t - 1.2) / 2.2)
  const surface = lerp(CUP.bottom - 8, CUP.top + 16, fill)
  const steam = span(t, 2.9, 3.5)
  const filterTop = lerp(190, 146, inFilter)
  const wob = Math.sin(t * 26) * 0.9

  return (
    <svg viewBox="0 0 800 450" className="block w-full">
      <defs>
        <clipPath id="cup-in"><path d="M338 298H462L452 366Q448 384 430 384H370Q352 384 348 366Z" /></clipPath>
        <clipPath id="cone-in"><path d="M330 122H470L417 222H383Z" /></clipPath>
      </defs>
      <rect width="800" height="450" fill="#ecd0a0" />
      <circle cx="400" cy="205" r="186" fill="#f4e0ba" />
      {/* prateleira ao fundo */}
      <rect x="600" y="150" width="200" height="11" rx="5" fill="#b98049" />
      <rect x="640" y="98" width="38" height="52" rx="8" fill="#b8402a" />
      <rect x="644" y="88" width="30" height="13" rx="4" fill="#8b6238" />
      <rect x="692" y="112" width="44" height="38" rx="8" fill="#6f8a45" />
      <rect y="392" width="800" height="58" fill="#8b6238" />
      <rect y="392" width="800" height="9" fill="#a87a49" />

      {/* suporte de madeira */}
      <path d="M512 392V148" stroke="#6b4526" strokeWidth="15" strokeLinecap="round" />
      <rect x="452" y="142" width="68" height="13" rx="6" fill="#6b4526" />
      <rect x="300" y="386" width="232" height="13" rx="6" fill="#6b4526" />

      {/* filtro com o café */}
      <g clipPath="url(#cone-in)">
        <rect x="325" y="120" width="150" height="105" fill="#fffaf0" />
        <rect x="325" y={filterTop} width="150" height="90" fill="#7a4a26" />
        <ellipse cx="400" cy={filterTop} rx={lerp(34, 57, inFilter)} ry="6" fill="#a06a3a" />
        <rect x="325" y="192" width="150" height="40" fill="#3e2412" />
      </g>
      <path d="M322 118H478L421 228H379Z" fill="none" stroke="#b8402a" strokeWidth="9" strokeLinejoin="round" />
      <path d="M352 130L388 212M448 130L412 212" stroke="#b8402a" strokeWidth="3" opacity=".35" />
      <rect x="366" y="226" width="68" height="11" rx="5.5" fill="#b8402a" />

      {/* água caindo da chaleira */}
      {pouring && (
        <path d={`M378 ${84}Q${392 + wob} 92 ${395 + wob} ${lerp(96, filterTop + 3, water)}`} stroke="#8ec5d3" strokeWidth="8" fill="none" strokeLinecap="round" />
      )}

      {/* café saindo do filtro para a xícara */}
      {dripping && (
        <path
          d={`M400 238V${lerp(238, surface, span(t, 1.05, 1.25))}`}
          stroke="#5a3218"
          strokeWidth={t < 3.1 ? 6 + wob * 0.6 : 4}
          strokeDasharray={t < 3.1 ? undefined : '9 15'}
          strokeDashoffset={-t * 130}
          strokeLinecap="round"
        />
      )}

      {/* xícara de vidro, para ver encher */}
      <path d="M458 314Q508 308 502 340T448 366" fill="none" stroke="#fffaf0" strokeWidth="13" strokeLinecap="round" />
      <path d="M338 298H462L452 366Q448 384 430 384H370Q352 384 348 366Z" fill="#fffaf0" opacity=".55" />
      {fill > 0 && (
        <g clipPath="url(#cup-in)">
          <rect x="330" y={surface} width="140" height="100" fill="#5a3218" />
          <ellipse cx="400" cy={surface} rx="66" ry="5" fill="#8c5730" />
        </g>
      )}
      <path d="M338 298H462L452 366Q448 384 430 384H370Q352 384 348 366Z" fill="none" stroke="#fffaf0" strokeWidth="6" strokeLinejoin="round" />
      <path d="M354 312L360 358" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity=".6" />

      {/* vapor */}
      {[-112, -88, 88, 112].map((dx, i) => (
        <path
          key={dx}
          d={`M${400 + dx * 0.62} ${286 - steam * 6}q${9 * Math.sin(t * 4 + i)} -14 0 -27t0 -27`}
          stroke="#fffaf0"
          strokeWidth="6"
          fill="none"
          strokeLinecap="round"
          opacity={steam * 0.85}
        />
      ))}

      {/* chaleira: gira em torno do bico para o jato não sair do lugar */}
      <g transform={`translate(${lerp(-330, 0, arrive) - leave * 430} ${-leave * 20}) rotate(${tilt} 378 84)`}>
        <path d="M262 176C322 176 306 84 376 84" stroke="#39525f" strokeWidth="13" fill="none" strokeLinecap="round" />
        <path d="M158 112C96 96 92 196 152 188" stroke="#6b4526" strokeWidth="15" fill="none" strokeLinecap="round" />
        <path d="M166 100H252L276 206Q278 216 266 216H152Q140 216 142 206Z" fill="#4a6880" />
        <path d="M180 114L168 196" stroke="#8fabbd" strokeWidth="8" strokeLinecap="round" />
        <rect x="160" y="90" width="98" height="13" rx="6.5" fill="#39525f" />
        <circle cx="209" cy="82" r="10" fill="#6b4526" />
      </g>
    </svg>
  )
}
