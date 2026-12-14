import type { ReactNode } from 'react'

/** Small labelled diagrams for questions. Drawn in the app's ink colour so they work in dark mode. */
const P = '#ff3ea5'
const L = '#7d5fe0'
const M = '#0e9a63'

function Fig({ children, vb = '0 0 260 180', label }: { children: ReactNode; vb?: string; label: string }) {
  return (
    <svg viewBox={vb} role="img" aria-label={label} fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" fontFamily="Figtree, system-ui" fontWeight="800" fontSize="15">
      {children}
    </svg>
  )
}
const t = (x: number, y: number, s: string, c = 'currentColor', a: 'start' | 'middle' | 'end' = 'middle') => (
  <text x={x} y={y} fill={c} stroke="none" textAnchor={a}>
    {s}
  </text>
)
const tick = (x1: number, y1: number, x2: number, y2: number) => {
  const mx = (x1 + x2) / 2
  const my = (y1 + y2) / 2
  const dx = x2 - x1
  const dy = y2 - y1
  const len = Math.hypot(dx, dy)
  const nx = (-dy / len) * 7
  const ny = (dx / len) * 7
  return <line x1={mx - nx} y1={my - ny} x2={mx + nx} y2={my + ny} stroke={P} strokeWidth="3" />
}

export function Figure({ id }: { id: string }) {
  switch (id) {
    case 'iso':
      return (
        <Fig label="Isosceles triangle ABC with AB equal to AC and angle B 65 degrees">
          <polygon points="130,20 50,155 210,155" />
          {tick(130, 20, 50, 155)}
          {tick(130, 20, 210, 155)}
          {t(130, 14, 'A')}
          {t(38, 168, 'B')}
          {t(222, 168, 'C')}
          {t(84, 146, '65°', L)}
          {t(130, 60, '?', P)}
        </Fig>
      )
    case 'midpoint':
      return (
        <Fig label="Triangle ABC with D and E the midpoints of AB and AC, DE joined, BC 12 cm">
          <polygon points="130,15 30,160 230,160" />
          <line x1="80" y1="87.5" x2="180" y2="87.5" stroke={P} />
          <circle cx="80" cy="87.5" r="4" fill={P} stroke="none" />
          <circle cx="180" cy="87.5" r="4" fill={P} stroke="none" />
          {t(130, 10, 'A')}
          {t(20, 172, 'B')}
          {t(240, 172, 'C')}
          {t(66, 88, 'D', P, 'end')}
          {t(194, 88, 'E', P, 'start')}
          {t(130, 80, '?', P)}
          {t(130, 178, '12 cm', L)}
        </Fig>
      )
    case 'right68':
      return (
        <Fig label="Right triangle with legs 6 cm and 8 cm">
          <polygon points="50,30 50,150 210,150" />
          <rect x="50" y="136" width="14" height="14" strokeWidth="2" />
          {t(34, 95, '6', L, 'end')}
          {t(130, 172, '8', L)}
          {t(142, 82, '?', P)}
        </Fig>
      )
    case 'ladder':
      return (
        <Fig label="Ladder 13 m leaning on a wall with its foot 5 m from the wall">
          <line x1="200" y1="10" x2="200" y2="160" strokeWidth="6" stroke={L} />
          <line x1="20" y1="160" x2="240" y2="160" />
          <line x1="110" y1="160" x2="200" y2="30" stroke={P} strokeWidth="5" />
          <rect x="186" y="146" width="14" height="14" strokeWidth="2" />
          {t(140, 85, '13 m', P, 'end')}
          {t(155, 176, '5 m')}
          {t(214, 100, '?', L, 'start')}
        </Fig>
      )
    case 'para':
      return (
        <Fig label="Parallelogram ABCD with angle A 70 degrees">
          <polygon points="40,150 90,40 230,40 180,150" />
          {t(30, 166, 'A')}
          {t(84, 30, 'B')}
          {t(238, 30, 'C')}
          {t(188, 166, 'D')}
          {t(76, 140, '70°', L)}
          {t(98, 64, '?', P)}
        </Fig>
      )
    case 'chord':
      return (
        <Fig vb="0 0 260 200" label="Circle with radius 13 cm and a chord 5 cm from the centre">
          <circle cx="130" cy="100" r="85" />
          <line x1="65.6" y1="133" x2="194.4" y2="133" stroke={P} strokeWidth="4" />
          <line x1="130" y1="100" x2="130" y2="133" stroke={M} strokeDasharray="5 5" />
          <line x1="130" y1="100" x2="194.4" y2="133" stroke={L} />
          <circle cx="130" cy="100" r="4" fill="currentColor" stroke="none" />
          {t(122, 96, 'O', 'currentColor', 'end')}
          {t(170, 108, '13', L)}
          {t(120, 124, '5', M, 'end')}
          {t(130, 156, '?', P)}
        </Fig>
      )
    case 'heron':
      return (
        <Fig label="Triangle with sides 13, 14 and 15 cm">
          <polygon points="30,155 230,155 100,20" />
          {t(130, 175, '14', L)}
          {t(52, 82, '13', L, 'end')}
          {t(176, 82, '15', L, 'start')}
        </Fig>
      )
    case 'cuboid':
      return (
        <Fig vb="-30 0 290 180" label="Cuboid 5 cm long, 4 cm wide, 3 cm tall">
          <polygon points="40,70 170,70 170,150 40,150" />
          <polygon points="40,70 90,30 220,30 170,70" />
          <polygon points="170,70 220,30 220,110 170,150" />
          {t(105, 170, '5 cm', L)}
          {t(212, 138, '4 cm', L, 'start')}
          {t(30, 114, '3 cm', L, 'end')}
        </Fig>
      )
    case 'trig345':
      return (
        <Fig label="Right triangle with angle theta, opposite side 3, adjacent side 4, hypotenuse 5">
          <polygon points="40,150 210,150 210,30" />
          <rect x="196" y="136" width="14" height="14" strokeWidth="2" />
          <path d="M80,150 A40,40 0 0 0 72,128" stroke={P} />
          {t(92, 142, 'θ', P)}
          {t(125, 172, '4', L)}
          {t(226, 96, '3', L, 'start')}
          {t(112, 80, '5', L, 'end')}
        </Fig>
      )
    case 'vtgraph':
      return (
        <Fig label="Velocity time graph rising from 0 to 20 metres per second in 4 seconds, then flat until 10 seconds">
          <polygon points="40,150 96,60 180,60 180,150" fill="#1fcf8a33" stroke="none" />
          <polyline points="40,150 96,60 180,60" stroke={P} strokeWidth="4" />
          <line x1="40" y1="150" x2="240" y2="150" />
          <line x1="40" y1="150" x2="40" y2="20" />
          <line x1="96" y1="60" x2="96" y2="150" strokeDasharray="4 4" strokeWidth="1.5" />
          <line x1="180" y1="60" x2="180" y2="150" strokeDasharray="4 4" strokeWidth="1.5" />
          {t(40, 168, '0')}
          {t(96, 168, '4')}
          {t(180, 168, '10')}
          {t(232, 168, 't (s)')}
          {t(32, 64, '20', 'currentColor', 'end')}
          {t(58, 18, 'v (m/s)', 'currentColor', 'start')}
        </Fig>
      )
    default:
      return null
  }
}
