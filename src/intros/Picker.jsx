import { clamp } from './useClock.js'

const SKIN = '#b5754a'
const SKIN_SHADE = '#9c6039'
const SHIRT = '#2f7f8c'
const SHIRT_SHADE = '#25666f'
const HAIR = '#2e1a10'
const HIP = [338, 304]

const rotate = ([x, y], deg, [ox, oy]) => {
  const a = (deg * Math.PI) / 180
  return [ox + (x - ox) * Math.cos(a) - (y - oy) * Math.sin(a), oy + (x - ox) * Math.sin(a) + (y - oy) * Math.cos(a)]
}
const mix = (a, b, p) => [a[0] + (b[0] - a[0]) * p, a[1] + (b[1] - a[1]) * p]

// Braço em uma curva só (ombro, cotovelo, mão), para dobrar macio. A manga vai até perto do punho.
function Arm({ from, to, bone, sleeve, skin, width = 23 }) {
  const dx = to[0] - from[0]
  const dy = to[1] - from[1]
  const d = Math.min(Math.hypot(dx, dy), bone * 2 - 1)
  const bend = Math.sqrt(bone * bone - (d / 2) ** 2) * 1.15
  const a = Math.atan2(dy, dx)
  const joint = [(from[0] + to[0]) / 2 - Math.sin(a) * bend, (from[1] + to[1]) / 2 + Math.cos(a) * bend]
  const cut = 0.72
  const p1 = mix(from, joint, cut)
  const p2 = mix(joint, to, cut)
  const cuff = mix(p1, p2, cut)
  const wrist = (Math.atan2(to[1] - joint[1], to[0] - joint[0]) * 180) / Math.PI

  return (
    <g strokeLinecap="round" fill="none">
      <path d={`M${from}Q${joint} ${to}`} stroke={skin} strokeWidth={width * 0.58} />
      <path d={`M${from}Q${p1} ${cuff}`} stroke={sleeve} strokeWidth={width} />
      <g transform={`translate(${to}) rotate(${wrist})`} fill={skin}>
        <ellipse cx="4" rx="11" ry="8" />
        <path d="M6 -4L18 -3M7 1L19 3" stroke={skin} strokeWidth="5.5" />
        <path d="M0 -5L9 -11" stroke={skin} strokeWidth="5.5" />
      </g>
    </g>
  )
}

/**
 * Quem colhe. `hand` é onde está a mão que apanha; `reach` (0 a 1) é o quanto ela se estica.
 * O corpo todo acompanha: tronco, quadril, cabeça e trança.
 */
export default function Picker({ t, hand, reach, look, sway, basket, children }) {
  const breathe = Math.sin(t * 2.4)
  const lean = reach * 6 - 1 + breeze(t)
  const shift = reach * 5
  const shoulder = rotate([337, 222], lean, HIP).map((v, i) => v + (i === 0 ? shift : breathe * 0.6))
  const farShoulder = rotate([354, 218], lean, HIP).map((v, i) => v + (i === 0 ? shift : 0))
  const braid = -lean * 1.6 + Math.sin(t * 3.1) * 3
  const blink = t % 2.3 > 2.16

  return (
    <g>
      <ellipse cx="345" cy="397" rx="64" ry="7" fill="#4d2d18" opacity=".45" />

      {/* braço de trás: segura o galho */}
      <Arm from={farShoulder} to={[452 + sway, 262]} bone={66} sleeve={SHIRT_SHADE} skin={SKIN_SHADE} width={21} />

      {/* pernas e botas: os pés ficam no chão, o quadril se move */}
      <path d={`M${312 + shift} 290C${304 + shift * 0.6} 322 308 346 303 374H326C334 350 ${342 + shift * 0.5} 326 ${350 + shift} 292Z`} fill="#34485a" />
      <path d="M301 366H328L329 381Q345 384 346 396H300Z" fill="#b87b3e" />
      <path d="M299 392H347V398H299Z" fill="#7d4f24" />
      <path d={`M${322 + shift} 290C${328 + shift * 0.6} 322 338 346 343 374H368C374 344 ${378 + shift * 0.5} 318 ${369 + shift} 290Z`} fill="#466078" />
      <path d="M341 366H370L371 381Q389 384 390 396H341Z" fill="#cf9150" />
      <path d="M340 392H391V398H340Z" fill="#8f5c2b" />
      <path d="M339 363H372V371H339Z" fill="#dba566" />

      <g transform={`translate(${shift} 0) rotate(${lean} ${HIP})`}>
        {/* trança */}
        <g transform={`rotate(${braid} 322 180)`}>
          {[0, 1, 2, 3, 4].map((i) => (
            <ellipse key={i} cx={317 - i * 2.2} cy={188 + i * 12} rx={9.5 - i} ry="8.5" fill={HAIR} />
          ))}
          <rect x="302" y="241" width="13" height="5" rx="2.5" fill="#b8402a" />
          <path d="M304 246Q302 258 308 264Q314 256 313 246Z" fill={HAIR} />
        </g>

        {/* tronco */}
        <path d={`M332 197C313 200 307 226 ${312 - breathe * 0.6} 262C313 280 310 294 307 308Q338 320 373 309C374 292 369 280 ${370 + breathe} 258C373 232 371 208 357 198Z`} fill={SHIRT} />
        <path d="M332 197C313 200 307 226 312 262C313 280 310 294 307 308Q315 312 325 313C321 270 323 226 340 199Z" fill={SHIRT_SHADE} opacity=".6" />
        {/* alça do cesto */}
        <path d="M324 205Q350 250 374 296" stroke="#8e5d2a" strokeWidth="7" fill="none" />

        {/* pescoço e lenço */}
        <path d="M334 176H356V202H334Z" fill={SKIN_SHADE} />
        <path d="M325 193Q344 205 363 191L368 203Q346 220 320 205Z" fill="#d95f3b" />
        <path d="M355 203L372 216L354 219Z" fill="#b8492a" />

        {/* cabeça: acompanha a mão com o olhar */}
        <g transform={`rotate(${look} 342 186)`}>
          <path d="M322 148C321 127 336 121 349 122C365 124 371 136 371 149C371 152 377 158 376 161C375 164 371 164 371 167C371 181 360 189 348 187C331 184 323 168 322 148Z" fill={SKIN} />
          <path d="M319 142C311 160 313 182 326 188C335 182 333 168 336 158L342 140Z" fill={HAIR} />
          <ellipse cx="336" cy="162" rx="5" ry="7" fill={SKIN} />
          <circle cx="337" cy="171" r="2.2" fill="#ecc58f" />
          {blink ? (
            <path d="M355 155H363" stroke={HAIR} strokeWidth="2.6" strokeLinecap="round" />
          ) : (
            <ellipse cx="359.5" cy="154.5" rx="2.7" ry="3.6" fill={HAIR} />
          )}
          <path d="M353 146Q359 142 365 145" stroke={HAIR} strokeWidth="2.6" fill="none" strokeLinecap="round" />
          <circle cx="353" cy="166" r="6" fill="#d9694a" opacity=".35" />
          <path d="M356 174Q362 179 368 173" stroke="#6b3218" strokeWidth="2.6" fill="none" strokeLinecap="round" />

          {/* chapéu de palha */}
          <path d="M318 139C319 108 333 98 349 99C366 100 375 114 375 133C356 142 337 144 318 139Z" fill="#e3b767" />
          <path d="M318 139C337 144 356 142 375 133L374 123C356 132 337 134 318 129Z" fill="#b8402a" />
          <path d="M290 148C314 127 376 119 405 137C380 151 318 158 290 148Z" fill="#efcb83" />
          <path d="M290 148C318 152 378 147 405 137C380 151 318 158 290 148Z" fill="#cf9f50" />
          <path d="M330 108Q346 103 364 110M324 118Q346 111 371 119" stroke="#cf9f50" strokeWidth="2" fill="none" />
        </g>
      </g>

      {/* cesto preso na cintura */}
      <g transform={`translate(${shift} ${basket}) rotate(${reach * 2.5} 398 296)`}>{children}</g>

      {/* braço da frente: apanha o fruto */}
      <Arm from={shoulder} to={hand} bone={74} sleeve={SHIRT} skin={SKIN} />
    </g>
  )
}

const breeze = (t) => Math.sin(t * 1.7) * 0.6

export const basketShake = (since) => (since < 0 ? 0 : Math.sin(clamp(since / 0.3) * Math.PI) * 4)
