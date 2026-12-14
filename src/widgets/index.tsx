import { useRef, useState } from 'react'
import type { WidgetId } from '../lib/types'
import { Buoyancy, IncDec, LoopTrace, Mirror, MotionGraph, Pressure, SoundBand, Vernier } from './more'

const PINK = '#ff3ea5'
const LILAC = '#b49cff'
const BUTTER = '#ffd93d'
const MINT = '#1fcf8a'
const INK = 'currentColor'

export function Widget({ id }: { id: WidgetId }) {
  switch (id) {
    case 'numberline':
      return <NumberLine />
    case 'cigrowth':
      return <CIGrowth />
    case 'squaretiles':
      return <SquareTiles />
    case 'pythagoras':
      return <Pythagoras />
    case 'trig':
      return <Trig />
    case 'coordgrid':
      return <CoordGrid />
    case 'circlechord':
      return <CircleChord />
    case 'vernier':
      return <Vernier />
    case 'motiongraph':
      return <MotionGraph />
    case 'pressure':
      return <Pressure />
    case 'buoyancy':
      return <Buoyancy />
    case 'mirror':
      return <Mirror />
    case 'soundband':
      return <SoundBand />
    case 'incdec':
      return <IncDec />
    case 'looptrace':
      return <LoopTrace />
  }
}

function Slider({ label, v, set, min, max, step = 1, fmt }: { label: string; v: number; set: (n: number) => void; min: number; max: number; step?: number; fmt?: (n: number) => string }) {
  return (
    <label className="slider">
      <span>{label}</span>
      <input type="range" min={min} max={max} step={step} value={v} onChange={(e) => set(Number(e.target.value))} />
      <output>{fmt ? fmt(v) : v}</output>
    </label>
  )
}

const r2 = (n: number) => Math.round(n * 100) / 100
const inr = (n: number) => '₹' + Math.round(n).toLocaleString('en-IN')

/* ---------- number line: rational vs irrational ---------- */
const NL = [
  { t: '1/2', v: 0.5, r: true, d: '0.5 (stops)' },
  { t: '2/3', v: 2 / 3, r: true, d: '0.666… (repeats)' },
  { t: '√2', v: Math.SQRT2, r: false, d: '1.41421356… (never repeats)' },
  { t: '1.75', v: 1.75, r: true, d: '= 7/4' },
  { t: '√3', v: Math.sqrt(3), r: false, d: '1.7320508… (never repeats)' },
  { t: '22/7', v: 22 / 7, r: true, d: '3.142857142857… (repeats)' },
  { t: 'π', v: Math.PI, r: false, d: '3.14159265… (never repeats)' },
  { t: '√4', v: 2, r: true, d: '= 2, a perfect square' },
]
function NumberLine() {
  const [on, setOn] = useState<string[]>(['1/2', '√2'])
  const x = (v: number) => 20 + (v / 3.5) * 300
  const toggle = (t: string) => setOn((o) => (o.includes(t) ? o.filter((z) => z !== t) : [...o, t]))
  const last = NL.find((n) => n.t === on[on.length - 1])
  return (
    <div className="widget">
      <svg viewBox="0 0 340 92" aria-label="Number line from 0 to 3.5">
        <line x1="12" y1="60" x2="330" y2="60" stroke={INK} strokeWidth="3" strokeLinecap="round" />
        {[0, 1, 2, 3].map((n) => (
          <g key={n}>
            <line x1={x(n)} y1="52" x2={x(n)} y2="68" stroke={INK} strokeWidth="3" />
            <text x={x(n)} y="86" textAnchor="middle" fontWeight="800" fontSize="14" fill={INK}>
              {n}
            </text>
          </g>
        ))}
        {NL.filter((n) => on.includes(n.t)).map((n, i) => (
          <g key={n.t}>
            <line x1={x(n.v)} y1={60} x2={x(n.v)} y2={i % 2 ? 22 : 36} stroke={n.r ? LILAC : PINK} strokeWidth="2" />
            <circle cx={x(n.v)} cy="60" r="7" fill={n.r ? LILAC : PINK} stroke="#fff" strokeWidth="2" />
            <text x={x(n.v)} y={i % 2 ? 16 : 30} textAnchor="middle" fontWeight="800" fontSize="14" fill={n.r ? '#7d5fe0' : PINK}>
              {n.t}
            </text>
          </g>
        ))}
      </svg>
      <div className="chips">
        {NL.map((n) => (
          <button key={n.t} className={on.includes(n.t) ? 'on' : ''} onClick={() => toggle(n.t)} aria-pressed={on.includes(n.t)}>
            {n.t}
          </button>
        ))}
      </div>
      {last && (
        <div className="readout">
          <span style={{ color: last.r ? '#7d5fe0' : PINK }}>
            {last.t} = {last.d} → {last.r ? 'rational' : 'irrational'}
          </span>
        </div>
      )}
      <div className="wnote">Tap numbers to place them. Lilac = rational, pink = irrational.</div>
    </div>
  )
}

/* ---------- compound vs simple interest ---------- */
function CIGrowth() {
  const [P, setP] = useState(10000)
  const [r, setR] = useState(10)
  const [n, setN] = useState(5)
  const si = (t: number) => P + (P * r * t) / 100
  const ci = (t: number) => P * Math.pow(1 + r / 100, t)
  const max = ci(n)
  const years = Array.from({ length: n + 1 }, (_, t) => t)
  const bw = 300 / (n + 1)
  return (
    <div className="widget">
      <svg viewBox="0 0 320 170" aria-label="Bars comparing simple and compound interest each year">
        {years.map((t) => {
          const hs = (si(t) / max) * 130
          const hc = (ci(t) / max) * 130
          const x0 = 12 + t * bw
          return (
            <g key={t}>
              <rect x={x0} y={150 - hs} width={bw * 0.4} height={hs} rx="4" fill={LILAC} />
              <rect x={x0 + bw * 0.42} y={150 - hc} width={bw * 0.4} height={hc} rx="4" fill={PINK} />
              <text x={x0 + bw * 0.41} y="166" textAnchor="middle" fontSize="11" fontWeight="800" fill={INK}>
                Y{t}
              </text>
            </g>
          )
        })}
      </svg>
      <div className="readout">
        <span style={{ color: '#7d5fe0' }}>Simple: {inr(si(n))}</span>
        <span style={{ color: PINK }}>Compound: {inr(ci(n))}</span>
        <span>Extra from compounding: {inr(ci(n) - si(n))}</span>
      </div>
      <Slider label="Saved" v={P} set={setP} min={1000} max={50000} step={1000} fmt={inr} />
      <Slider label="Rate" v={r} set={setR} min={1} max={20} fmt={(v) => v + '%'} />
      <Slider label="Years" v={n} set={setN} min={1} max={10} />
      <div className="wnote">Compound interest earns interest on last year’s interest too, so the pink bars pull ahead.</div>
    </div>
  )
}

/* ---------- (a+b)² as tiles ---------- */
function SquareTiles() {
  const [a, setA] = useState(5)
  const [b, setB] = useState(3)
  const s = 220 / (a + b)
  const A = a * s
  return (
    <div className="widget">
      <svg viewBox="-24 -24 270 270" aria-label="A square of side a plus b split into four tiles">
        <rect x="0" y="0" width={A} height={A} fill={PINK} rx="4" />
        <rect x={A} y="0" width={b * s} height={A} fill={LILAC} rx="4" />
        <rect x="0" y={A} width={A} height={b * s} fill={LILAC} rx="4" />
        <rect x={A} y={A} width={b * s} height={b * s} fill={BUTTER} rx="4" />
        <g fontWeight="800" textAnchor="middle" fontSize="15">
          <text x={A / 2} y={A / 2 + 5} fill="#fff">a² = {a * a}</text>
          <text x={A + (b * s) / 2} y={A / 2 + 5} fill="#2a1650">ab = {a * b}</text>
          <text x={A / 2} y={A + (b * s) / 2 + 5} fill="#2a1650">ab = {a * b}</text>
          <text x={A + (b * s) / 2} y={A + (b * s) / 2 + 5} fill="#5a3d00" fontSize="13">b²={b * b}</text>
          <text x={A / 2} y="-8" fill={INK}>a = {a}</text>
          <text x={A + (b * s) / 2} y="-8" fill={INK}>b = {b}</text>
        </g>
      </svg>
      <div className="readout">
        <span>
          ({a}+{b})² = {(a + b) ** 2}
        </span>
        <span>
          = {a * a} + 2×{a * b} + {b * b}
        </span>
      </div>
      <Slider label="a" v={a} set={setA} min={1} max={9} />
      <Slider label="b" v={b} set={setB} min={1} max={9} />
      <div className="wnote">The big square is always a² + 2ab + b² — never just a² + b².</div>
    </div>
  )
}

/* ---------- Pythagoras ---------- */
function Pythagoras() {
  const [a, setA] = useState(3)
  const [b, setB] = useState(4)
  const c = Math.hypot(a, b)
  const k = 110 / Math.max(a, b, 1)
  const ox = 160
  const oy = 150
  return (
    <div className="widget">
      <svg viewBox="0 0 330 200" aria-label="Right triangle with its sides labelled">
        <polygon points={`${ox},${oy} ${ox + b * k},${oy} ${ox},${oy - a * k}`} fill={`${LILAC}55`} stroke={INK} strokeWidth="3" strokeLinejoin="round" />
        <rect x={ox} y={oy - 14} width="14" height="14" fill="none" stroke={INK} strokeWidth="2" />
        <text x={ox - 10} y={oy - (a * k) / 2} textAnchor="end" fontWeight="800" fill={PINK}>a = {a}</text>
        <text x={ox + (b * k) / 2} y={oy + 22} textAnchor="middle" fontWeight="800" fill="#7d5fe0">b = {b}</text>
        <text x={ox + (b * k) / 2 + 10} y={oy - (a * k) / 2 - 6} fontWeight="800" fill={MINT}>c = {r2(c)}</text>
      </svg>
      <div className="readout">
        <span style={{ color: PINK }}>a² = {a * a}</span>
        <span style={{ color: '#7d5fe0' }}>b² = {b * b}</span>
        <span style={{ color: MINT }}>c² = {r2(c * c)}</span>
      </div>
      <div className="readout">
        <span>
          {a * a} + {b * b} = {a * a + b * b}, so c = √{a * a + b * b} = {r2(c)}
        </span>
      </div>
      <Slider label="Side a" v={a} set={setA} min={1} max={12} />
      <Slider label="Side b" v={b} set={setB} min={1} max={12} />
      <div className="wnote">Try 3 & 4, 6 & 8, 5 & 12 — whole-number answers are “Pythagorean triplets”.</div>
    </div>
  )
}

/* ---------- trig triangle ---------- */
function Trig() {
  const [deg, setDeg] = useState(30)
  const t = (deg * Math.PI) / 180
  const H = 10
  const opp = H * Math.sin(t)
  const adj = H * Math.cos(t)
  const k = 200 / H
  const ox = 40
  const oy = 170
  return (
    <div className="widget">
      <svg viewBox="0 0 300 200" aria-label="Right triangle with an adjustable angle">
        <polygon points={`${ox},${oy} ${ox + adj * k},${oy} ${ox + adj * k},${oy - opp * k}`} fill={`${PINK}22`} stroke={INK} strokeWidth="3" strokeLinejoin="round" />
        <path d={`M${ox + 30},${oy} A30 30 0 0 0 ${ox + 30 * Math.cos(t)},${oy - 30 * Math.sin(t)}`} fill="none" stroke={PINK} strokeWidth="3" />
        <text x={ox + 36} y={oy - 8} fontWeight="800" fill={PINK} fontSize="14">θ</text>
        <text x={ox + (adj * k) / 2} y={oy + 20} textAnchor="middle" fontWeight="800" fill="#7d5fe0" fontSize="13">adjacent {r2(adj)}</text>
        <text x={ox + adj * k + 6} y={oy - (opp * k) / 2} fontWeight="800" fill={MINT} fontSize="13">opp {r2(opp)}</text>
        <text x={ox + (adj * k) / 2 - 18} y={oy - (opp * k) / 2 - 10} textAnchor="end" fontWeight="800" fill={INK} fontSize="13">hyp 10</text>
      </svg>
      <div className="readout">
        <span>sin {deg}° = opp/hyp = {(Math.sin(t)).toFixed(3)}</span>
        <span>cos {deg}° = adj/hyp = {(Math.cos(t)).toFixed(3)}</span>
        <span>tan {deg}° = opp/adj = {(Math.tan(t)).toFixed(3)}</span>
      </div>
      <Slider label="Angle θ" v={deg} set={setDeg} min={5} max={85} fmt={(v) => v + '°'} />
      <div className="chips">
        {[30, 45, 60].map((d) => (
          <button key={d} className={deg === d ? 'on' : ''} onClick={() => setDeg(d)}>
            {d}°
          </button>
        ))}
      </div>
      <div className="wnote">The hypotenuse stays 10. Watch sin grow and cos shrink as θ gets bigger.</div>
    </div>
  )
}

/* ---------- coordinate grid ---------- */
function CoordGrid() {
  const [pts, setPts] = useState<[number, number][]>([
    [-2, 1],
    [2, 4],
  ])
  const ref = useRef<SVGSVGElement>(null)
  const S = 22
  const tap = (e: React.PointerEvent) => {
    const svg = ref.current!
    const r = svg.getBoundingClientRect()
    const vx = ((e.clientX - r.left) / r.width) * 264 - 132
    const vy = ((e.clientY - r.top) / r.height) * 264 - 132
    const p: [number, number] = [Math.round(vx / S), Math.round(-vy / S)]
    if (Math.abs(p[0]) > 5 || Math.abs(p[1]) > 5) return
    setPts((old) => [old[old.length - 1], p])
  }
  const [A, B] = pts
  const d = Math.hypot(B[0] - A[0], B[1] - A[1])
  const quad = (p: [number, number]) =>
    p[0] === 0 || p[1] === 0 ? 'on an axis' : p[0] > 0 ? (p[1] > 0 ? 'Quadrant I' : 'Quadrant IV') : p[1] > 0 ? 'Quadrant II' : 'Quadrant III'
  return (
    <div className="widget">
      <svg ref={ref} viewBox="-132 -132 264 264" onPointerDown={tap} aria-label="Coordinate grid. Tap to place points.">
        {Array.from({ length: 11 }, (_, i) => i - 5).map((i) => (
          <g key={i} stroke="currentColor" strokeOpacity={i === 0 ? 0.9 : 0.15} strokeWidth={i === 0 ? 2.5 : 1}>
            <line x1={i * S} y1={-110} x2={i * S} y2={110} />
            <line x1={-110} y1={i * S} x2={110} y2={i * S} />
          </g>
        ))}
        <text x="118" y="5" fontSize="12" fontWeight="800" fill={INK}>x</text>
        <text x="-4" y="-118" fontSize="12" fontWeight="800" fill={INK}>y</text>
        <line x1={A[0] * S} y1={-A[1] * S} x2={B[0] * S} y2={-B[1] * S} stroke={MINT} strokeWidth="3" strokeDasharray="6 5" />
        {pts.map((p, i) => (
          <g key={i}>
            <circle cx={p[0] * S} cy={-p[1] * S} r="7" fill={i ? PINK : LILAC} stroke="#fff" strokeWidth="2" />
            <text x={p[0] * S + 9} y={-p[1] * S - 9} fontSize="12" fontWeight="800" fill={i ? PINK : '#7d5fe0'}>
              {i ? 'B' : 'A'}({p[0]}, {p[1]})
            </text>
          </g>
        ))}
      </svg>
      <div className="readout">
        <span>
          B is {quad(B)}
        </span>
        <span>
          AB = √[({B[0]}−{A[0]})² + ({B[1]}−{A[1]})²] = {r2(d)}
        </span>
      </div>
      <div className="wnote">Tap anywhere on the grid to drop a new point B (the old B becomes A).</div>
    </div>
  )
}

/* ---------- chord distance from centre ---------- */
function CircleChord() {
  const [d, setD] = useState(3)
  const R = 5
  const k = 18
  const half = Math.sqrt(R * R - d * d)
  return (
    <div className="widget">
      <svg viewBox="-110 -110 220 220" aria-label="Circle with a chord and the perpendicular from the centre">
        <circle r={R * k} fill={`${LILAC}33`} stroke={INK} strokeWidth="3" />
        <line x1={-half * k} y1={d * k} x2={half * k} y2={d * k} stroke={PINK} strokeWidth="4" strokeLinecap="round" />
        <line x1="0" y1="0" x2="0" y2={d * k} stroke={MINT} strokeWidth="3" strokeDasharray="5 4" />
        <line x1="0" y1="0" x2={half * k} y2={d * k} stroke="#7d5fe0" strokeWidth="2.5" />
        {d > 0 && <rect x="0" y={d * k - 10} width="10" height="10" fill="none" stroke={INK} strokeWidth="1.5" />}
        <circle r="4" fill={INK} />
        <text x="-14" y="-6" fontSize="12" fontWeight="800" fill={INK}>O</text>
        <text x={(half * k) / 2 + 4} y={(d * k) / 2 - 4} fontSize="12" fontWeight="800" fill="#7d5fe0">r=5</text>
        <text x="6" y={(d * k) / 2 + 4} fontSize="12" fontWeight="800" fill={MINT}>d={d}</text>
      </svg>
      <div className="readout">
        <span>Half chord = √(5² − {d}²) = {r2(half)}</span>
        <span style={{ color: PINK }}>Chord = {r2(2 * half)}</span>
      </div>
      <Slider label="Distance d" v={d} set={setD} min={0} max={4.8} step={0.2} fmt={(v) => String(r2(v))} />
      <div className="wnote">The perpendicular from the centre always cuts the chord into two equal halves. Closer to the centre = longer chord.</div>
    </div>
  )
}
