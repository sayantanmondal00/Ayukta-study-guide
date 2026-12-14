import { useState } from 'react'

const PINK = '#ff3ea5'
const LILAC = '#b49cff'
const LILAC_D = '#7d5fe0'
const MINT = '#1fcf8a'
const BLUE = '#3a7bff'
const BUTTER = '#ffd93d'
const INK = 'currentColor'
const r2 = (n: number) => Math.round(n * 100) / 100

function Slider({ label, v, set, min, max, step = 1, fmt }: { label: string; v: number; set: (n: number) => void; min: number; max: number; step?: number; fmt?: (n: number) => string }) {
  return (
    <label className="slider">
      <span>{label}</span>
      <input type="range" min={min} max={max} step={step} value={v} onChange={(e) => set(Number(e.target.value))} />
      <output>{fmt ? fmt(v) : v}</output>
    </label>
  )
}

function Chips<T extends string | number>({ items, v, set }: { items: { k: T; t: string }[]; v: T; set: (k: T) => void }) {
  return (
    <div className="chips">
      {items.map((it) => (
        <button key={String(it.k)} className={v === it.k ? 'on' : ''} aria-pressed={v === it.k} onClick={() => set(it.k)}>
          {it.t}
        </button>
      ))}
    </div>
  )
}

/* ---------- Vernier callipers ---------- */
export function Vernier() {
  const [L, setL] = useState(23.6) // mm
  const px = 13 // px per mm
  const msr = Math.floor(L + 1e-9)
  const vsc = Math.round((L - msr) * 10) % 10
  const start = Math.max(0, msr - 6)
  const x = (mm: number) => 10 + (mm - start) * px
  return (
    <div className="widget">
      <svg viewBox="0 0 330 120" aria-label="Vernier scale reading">
        <rect x="0" y="18" width="330" height="40" rx="4" fill={`${LILAC}33`} />
        {Array.from({ length: 26 }, (_, i) => start + i).map((mm) => (
          <g key={mm}>
            <line x1={x(mm)} y1="58" x2={x(mm)} y2={mm % 10 === 0 ? 30 : mm % 5 === 0 ? 38 : 44} stroke={INK} strokeWidth={mm % 10 === 0 ? 2.5 : 1.5} />
            {mm % 10 === 0 && (
              <text x={x(mm)} y="26" textAnchor="middle" fontSize="12" fontWeight="800" fill={INK}>
                {mm / 10} cm
              </text>
            )}
          </g>
        ))}
        <rect x={x(L) - 4} y="58" width={9 * 0.9 * px * 1.0 + 8 + 0.9 * px} height="40" rx="4" fill={`${PINK}22`} stroke={PINK} strokeWidth="1.5" />
        {Array.from({ length: 11 }, (_, i) => i).map((i) => {
          const xv = x(L + i * 0.9)
          const hit = i === vsc
          return (
            <g key={i}>
              <line x1={xv} y1="58" x2={xv} y2={i % 5 === 0 ? 76 : 70} stroke={hit ? PINK : INK} strokeWidth={hit ? 3 : 1.5} />
              {i % 5 === 0 && (
                <text x={xv} y="90" textAnchor="middle" fontSize="11" fontWeight="800" fill={PINK}>
                  {i}
                </text>
              )}
            </g>
          )
        })}
        <text x={x(L) - 6} y="112" fontSize="11" fontWeight="800" fill={PINK}>
          vernier zero
        </text>
      </svg>
      <div className="readout">
        <span>Main scale: {msr} mm</span>
        <span style={{ color: PINK }}>Vernier division lined up: {vsc}</span>
        <span>
          Reading = {msr} + {vsc} × 0.1 = {r2(msr + vsc * 0.1)} mm
        </span>
      </div>
      <Slider label="Object" v={L} set={setL} min={6} max={45} step={0.1} fmt={(v) => `${v.toFixed(1)} mm`} />
      <div className="wnote">10 vernier divisions = 9 mm, so least count = 1 − 0.9 = 0.1 mm. Find the pink line that matches a main-scale line exactly.</div>
    </div>
  )
}

/* ---------- velocity–time graph ---------- */
export function MotionGraph() {
  const [u, setU] = useState(4)
  const [a, setA] = useState(2)
  const [t, setT] = useState(6)
  const v = u + a * t
  const s = u * t + 0.5 * a * t * t
  const W = 260
  const H = 130
  const vmax = Math.max(20, Math.ceil(Math.max(u, v) / 10) * 10)
  const X = (tt: number) => 40 + (tt / 10) * W
  const Y = (vv: number) => 150 - (Math.max(0, vv) / vmax) * H
  return (
    <div className="widget">
      <svg viewBox="0 0 320 175" aria-label="Velocity time graph with shaded area">
        <polygon points={`${X(0)},${Y(0)} ${X(0)},${Y(u)} ${X(t)},${Y(v)} ${X(t)},${Y(0)}`} fill={`${MINT}44`} />
        <line x1={X(0)} y1={Y(u)} x2={X(t)} y2={Y(v)} stroke={PINK} strokeWidth="3.5" strokeLinecap="round" />
        <line x1="40" y1="150" x2="305" y2="150" stroke={INK} strokeWidth="2.5" />
        <line x1="40" y1="150" x2="40" y2="12" stroke={INK} strokeWidth="2.5" />
        {[0, 2, 4, 6, 8, 10].map((tt) => (
          <text key={tt} x={X(tt)} y="166" textAnchor="middle" fontSize="11" fontWeight="700" fill={INK}>
            {tt}
          </text>
        ))}
        {[0, vmax / 2, vmax].map((vv) => (
          <text key={vv} x="34" y={Y(vv) + 4} textAnchor="end" fontSize="11" fontWeight="700" fill={INK}>
            {vv}
          </text>
        ))}
        <text x="300" y="142" textAnchor="end" fontSize="11" fontWeight="800" fill={INK}>t (s)</text>
        <text x="46" y="18" fontSize="11" fontWeight="800" fill={INK}>v (m/s)</text>
        <text x={(X(0) + X(t)) / 2} y={Math.min(140, (Y(0) + Y((u + v) / 2)) / 2 + 4)} textAnchor="middle" fontSize="12" fontWeight="800" fill="#0e9a63">
          area = s
        </text>
      </svg>
      <div className="readout">
        <span style={{ color: PINK }}>slope = a = {a} m/s²</span>
        <span>v = u + at = {r2(v)} m/s</span>
        <span style={{ color: '#0e9a63' }}>s = ut + ½at² = {r2(s)} m</span>
      </div>
      <Slider label="u (start)" v={u} set={setU} min={0} max={20} fmt={(x) => `${x} m/s`} />
      <Slider label="a" v={a} set={setA} min={-2} max={4} step={0.5} fmt={(x) => `${x} m/s²`} />
      <Slider label="time t" v={t} set={setT} min={1} max={10} fmt={(x) => `${x} s`} />
      <div className="wnote">{v < 0 ? 'The body would have stopped before this time — make a less negative.' : 'Slope of the pink line = acceleration. Green area = distance covered.'}</div>
    </div>
  )
}

/* ---------- liquid pressure ---------- */
const LIQ = [
  { k: 1000, t: 'Water' },
  { k: 800, t: 'Oil' },
  { k: 13600, t: 'Mercury' },
]
export function Pressure() {
  const [h, setH] = useState(5)
  const [rho, setRho] = useState(1000)
  const p = h * rho * 10
  const c = rho === 13600 ? '#b9b9c8' : rho === 800 ? '#ffd93d' : '#7cc4ff'
  const y = 30 + (h / 20) * 120
  const arrow = Math.min(60, 8 + p / 6000)
  return (
    <div className="widget">
      <svg viewBox="0 0 320 170" aria-label="Tank of liquid with a point at a chosen depth">
        <rect x="60" y="30" width="200" height="125" fill={`${c}88`} stroke={INK} strokeWidth="3" />
        <line x1="60" y1="30" x2="260" y2="30" stroke={c} strokeWidth="4" />
        <line x1="40" y1="30" x2="40" y2={y} stroke={PINK} strokeWidth="2.5" />
        <text x="34" y={(30 + y) / 2 + 4} textAnchor="end" fontSize="12" fontWeight="800" fill={PINK}>
          h
        </text>
        <circle cx="160" cy={y} r="7" fill={PINK} stroke="#fff" strokeWidth="2" />
        {[0, 90, 180, 270].map((ang) => {
          const rad = (ang * Math.PI) / 180
          return <line key={ang} x1={160 + Math.cos(rad) * 10} y1={y + Math.sin(rad) * 10} x2={160 + Math.cos(rad) * (10 + arrow)} y2={y + Math.sin(rad) * (10 + arrow)} stroke={LILAC_D} strokeWidth="3" strokeLinecap="round" />
        })}
      </svg>
      <div className="readout">
        <span>
          p = hρg = {h} × {rho} × 10
        </span>
        <span style={{ color: PINK }}>= {p.toLocaleString('en-IN')} Pa</span>
      </div>
      <Slider label="Depth h" v={h} set={setH} min={0} max={20} step={0.5} fmt={(v) => `${v} m`} />
      <Chips items={LIQ} v={rho} set={setRho} />
      <div className="wnote">Pressure grows with depth and density, and pushes equally in every direction (the lilac arrows).</div>
    </div>
  )
}

/* ---------- buoyancy / floatation ---------- */
const FLUIDS = [
  { k: 1000, t: 'Fresh water' },
  { k: 1025, t: 'Sea water' },
  { k: 800, t: 'Oil' },
]
export function Buoyancy() {
  const [d, setD] = useState(600)
  const [rho, setRho] = useState(1000)
  const frac = d / rho
  const sinks = frac > 1
  const B = 60
  const surface = 70
  const top = sinks ? 150 - B : surface - B + frac * B
  return (
    <div className="widget">
      <svg viewBox="0 0 320 170" aria-label="Block floating or sinking in a liquid">
        <rect x="40" y={surface} width="240" height="90" fill={rho === 800 ? '#ffd93d88' : rho === 1025 ? '#5fb2ff88' : '#7cc4ff88'} />
        <line x1="40" y1={surface} x2="280" y2={surface} stroke={BLUE} strokeWidth="3" />
        <rect x="130" y={top} width={B} height={B} rx="6" fill={d > 1500 ? '#9a8fb5' : d > 900 ? '#c08552' : '#e9c48a'} stroke={INK} strokeWidth="3" />
        <line x1="290" y1={top} x2="290" y2={Math.min(top + B, Math.max(surface, top))} stroke={PINK} strokeWidth="3" />
      </svg>
      <div className="readout">
        <span>Object density {d} kg/m³ vs liquid {rho} kg/m³</span>
        <span style={{ color: sinks ? '#b8213a' : '#0e9a63' }}>{sinks ? 'Sinks — weight is more than the biggest possible upthrust' : `Floats with ${Math.round(frac * 100)}% under the surface`}</span>
      </div>
      <Slider label="Object" v={d} set={setD} min={200} max={2000} step={50} fmt={(v) => `${v}`} />
      <Chips items={FLUIDS} v={rho} set={setRho} />
      <div className="wnote">A floating body sinks until the liquid it pushes aside weighs as much as it does. Fraction under = ρ(object) ÷ ρ(liquid).</div>
    </div>
  )
}

/* ---------- spherical mirror ray diagram ---------- */
const POS = [
  { k: 'beyondC', t: 'Beyond C', u: 2.6 },
  { k: 'atC', t: 'At C', u: 2 },
  { k: 'CF', t: 'Between C & F', u: 1.5 },
  { k: 'atF', t: 'At F', u: 1 },
  { k: 'FP', t: 'Between F & P', u: 0.55 },
] as const
export function Mirror() {
  const [kind, setKind] = useState<'concave' | 'convex'>('concave')
  const [pos, setPos] = useState<(typeof POS)[number]['k']>('beyondC')
  const F = 58
  const MX = 280
  const AY = 120
  const h = 30
  const uu = (kind === 'convex' ? 1.5 : POS.find((p) => p.k === pos)!.u) * F
  const f = kind === 'concave' ? F : -F
  const atF = kind === 'concave' && pos === 'atF'
  const v = atF ? Infinity : (uu * f) / (uu - f) // + in front (real), − behind (virtual)
  const m = atF ? Infinity : -v / uu
  const ox = MX - uu
  const ix = MX - v
  const imgTop = atF ? 0 : AY - m * h
  /** Reflected ray from mirror point (mx,my): through the image if real, away from it (with a dashed back-extension) if virtual. */
  const ray = (mx: number, my: number, key: string) => {
    if (v > 0) {
      const k = (mx - 10) / (mx - ix)
      return <line key={key} x1={mx} y1={my} x2={mx - (mx - ix) * k} y2={my - (my - imgTop) * k} stroke={PINK} strokeWidth="2" />
    }
    const t = (10 - mx) / (mx - ix)
    return (
      <g key={key}>
        <line x1={mx} y1={my} x2={10} y2={my + (my - imgTop) * t} stroke={PINK} strokeWidth="2" />
        <line x1={mx} y1={my} x2={ix} y2={imgTop} stroke={PINK} strokeWidth="1.5" strokeDasharray="5 5" />
      </g>
    )
  }
  const desc = (() => {
    if (kind === 'convex') return 'Behind the mirror, between P and F — virtual, erect, diminished'
    return {
      beyondC: 'Between F and C — real, inverted, diminished',
      atC: 'At C — real, inverted, same size',
      CF: 'Beyond C — real, inverted, magnified',
      atF: 'At infinity — real, inverted, highly magnified',
      FP: 'Behind the mirror — virtual, erect, magnified',
    }[pos]
  })()
  return (
    <div className="widget">
      <svg viewBox="0 0 400 230" aria-label={`Ray diagram for a ${kind} mirror`}>
        <line x1="6" y1={AY} x2="394" y2={AY} stroke={INK} strokeOpacity=".5" strokeWidth="1.5" />
        <path d={kind === 'concave' ? `M${MX - 12},${AY - 95} Q${MX + 16},${AY} ${MX - 12},${AY + 95}` : `M${MX + 12},${AY - 95} Q${MX - 16},${AY} ${MX + 12},${AY + 95}`} fill="none" stroke={BLUE} strokeWidth="4" />
        {(kind === 'concave' ? [['F', MX - F], ['C', MX - 2 * F]] : [['F', MX + F], ['C', MX + 2 * F]]).map(([l, xx]) => (
          <g key={l as string}>
            <circle cx={xx as number} cy={AY} r="3.5" fill={INK} />
            <text x={xx as number} y={AY + 18} textAnchor="middle" fontSize="12" fontWeight="800" fill={INK}>{l}</text>
          </g>
        ))}
        <text x={MX + 4} y={AY + 18} fontSize="12" fontWeight="800" fill={INK}>P</text>
        {/* object */}
        <line x1={ox} y1={AY} x2={ox} y2={AY - h} stroke={LILAC_D} strokeWidth="4" />
        <path d={`M${ox - 6},${AY - h + 8} L${ox},${AY - h} L${ox + 6},${AY - h + 8}`} fill="none" stroke={LILAC_D} strokeWidth="3" />
        {/* incident rays */}
        <line x1={ox} y1={AY - h} x2={MX} y2={AY - h} stroke={BUTTER} strokeWidth="2.5" />
        <line x1={ox} y1={AY - h} x2={MX} y2={AY} stroke={BUTTER} strokeWidth="2.5" />
        {!atF && ray(MX, AY - h, 'a')}
        {!atF && ray(MX, AY, 'p')}
        {atF && (
          <>
            <line x1={MX} y1={AY - h} x2={10} y2={AY - h + ((MX - 10) * h) / F} stroke={PINK} strokeWidth="2" />
            <line x1={MX} y1={AY} x2={10} y2={AY + ((MX - 10) * h) / uu} stroke={PINK} strokeWidth="2" />
          </>
        )}
        {/* image */}
        {!atF && Math.abs(ix) < 2000 && (
          <g opacity={v > 0 ? 1 : 0.85}>
            <line x1={ix} y1={AY} x2={ix} y2={imgTop} stroke={MINT} strokeWidth="4" strokeDasharray={v > 0 ? undefined : '6 4'} />
            <circle cx={ix} cy={imgTop} r="4" fill={MINT} />
          </g>
        )}
      </svg>
      <div className="readout">
        <span style={{ color: '#0e9a63' }}>Image: {desc}</span>
      </div>
      <Chips
        items={[
          { k: 'concave', t: 'Concave' },
          { k: 'convex', t: 'Convex' },
        ]}
        v={kind}
        set={setKind}
      />
      {kind === 'concave' && <Chips items={POS.map((p) => ({ k: p.k, t: p.t }))} v={pos} set={setPos} />}
      <div className="wnote">Yellow = rays from the object. Pink = reflected rays. Green = the image (dashed if virtual).</div>
    </div>
  )
}

/* ---------- sound frequency band ---------- */
export function SoundBand() {
  const [e, setE] = useState(2.6) // log10 Hz
  const f = Math.pow(10, e)
  const band = f < 20 ? 'infra' : f > 20000 ? 'ultra' : 'audible'
  const info = {
    infra: { t: 'Infrasonic (below 20 Hz)', ex: 'Earthquakes, elephants and whales calling over long distances', c: LILAC_D },
    audible: { t: 'Audible (20 Hz – 20 kHz)', ex: 'Voices, music, your favourite song', c: '#0e9a63' },
    ultra: { t: 'Ultrasonic (above 20 kHz)', ex: 'Bats and dolphins, SONAR, ultrasound scans, jewellery cleaning', c: PINK },
  }[band]
  const X = (ee: number) => 10 + (ee / 5) * 300
  const wl = 340 / f
  const waves = Math.min(40, Math.max(1.5, e * 6))
  const path = Array.from({ length: 121 }, (_, i) => {
    const xx = 10 + (i / 120) * 300
    const yy = 45 + Math.sin((i / 120) * waves * 2 * Math.PI) * 22
    return `${i ? 'L' : 'M'}${xx.toFixed(1)},${yy.toFixed(1)}`
  }).join(' ')
  const fmt = f >= 1000 ? `${r2(f / 1000)} kHz` : `${Math.round(f)} Hz`
  return (
    <div className="widget">
      <svg viewBox="0 0 320 130" aria-label="Sound wave and frequency band">
        <path d={path} fill="none" stroke={info.c} strokeWidth="2.5" />
        <rect x={X(0)} y="90" width={X(Math.log10(20)) - X(0)} height="16" fill={`${LILAC_D}55`} />
        <rect x={X(Math.log10(20))} y="90" width={X(Math.log10(20000)) - X(Math.log10(20))} height="16" fill={`${MINT}66`} />
        <rect x={X(Math.log10(20000))} y="90" width={X(5) - X(Math.log10(20000))} height="16" fill={`${PINK}55`} />
        <polygon points={`${X(e) - 7},84 ${X(e) + 7},84 ${X(e)},94`} fill={INK} />
        {[
          [0, '1 Hz'],
          [Math.log10(20), '20 Hz'],
          [Math.log10(20000), '20 kHz'],
        ].map(([ee, l]) => (
          <text key={l as string} x={X(ee as number)} y="124" textAnchor={ee === 0 ? 'start' : ee === 5 ? 'end' : 'middle'} fontSize="11" fontWeight="800" fill={INK}>
            {l}
          </text>
        ))}
      </svg>
      <div className="readout">
        <span style={{ color: info.c }}>
          {fmt}: {info.t}
        </span>
        <span>{info.ex}</span>
        <span>Wavelength in air ≈ 340 ÷ f = {wl >= 1 ? `${r2(wl)} m` : `${r2(wl * 100)} cm`}</span>
      </div>
      <Slider label="Frequency" v={e} set={setE} min={0} max={5} step={0.01} fmt={() => fmt} />
    </div>
  )
}

/* ---------- ++ / -- ---------- */
const OPS = [
  { k: 'a++', t: 'b = a++' },
  { k: '++a', t: 'b = ++a' },
  { k: 'a--', t: 'b = a--' },
  { k: '--a', t: 'b = --a' },
] as const
export function IncDec() {
  const [a0, setA0] = useState(5)
  const [op, setOp] = useState<(typeof OPS)[number]['k']>('a++')
  const delta = op.includes('++') ? 1 : -1
  const prefix = op.startsWith('+') || op.startsWith('-')
  const aAfter = a0 + delta
  const b = prefix ? aAfter : a0
  return (
    <div className="widget">
      <pre className="code" style={{ marginBottom: 10 }}>{`int a = ${a0};\nint b = ${op};`}</pre>
      <div className="readout" style={{ fontSize: 17 }}>
        <span style={{ color: PINK }}>b = {b}</span>
        <span style={{ color: LILAC_D }}>a = {aAfter}</span>
      </div>
      <div className="wnote">
        {prefix
          ? `Prefix: change a first (to ${aAfter}), then use it — so b gets ${aAfter}.`
          : `Postfix: use a first (b gets ${a0}), then change it to ${aAfter}.`}
      </div>
      <Chips items={OPS.map((o) => ({ k: o.k, t: o.t }))} v={op} set={setOp} />
      <Slider label="Start a" v={a0} set={setA0} min={0} max={9} />
    </div>
  )
}

/* ---------- loop tracer ---------- */
export function LoopTrace() {
  const [n, setN] = useState(4)
  const [step, setStep] = useState(0)
  const rows: { i: number; cond: boolean; sum: number }[] = []
  let sum = 0
  for (let i = 1; i <= n + 1; i++) {
    const cond = i <= n
    if (cond) sum += i
    rows.push({ i, cond, sum })
  }
  const shown = rows.slice(0, step)
  const done = step >= rows.length
  return (
    <div className="widget">
      <pre className="code" style={{ marginBottom: 10 }}>{`int sum = 0;\nfor (int i = 1; i <= ${n}; i++) {\n    sum += i;\n}\nSystem.out.println(sum);`}</pre>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontWeight: 700, fontSize: 14, textAlign: 'center' }}>
        <thead>
          <tr style={{ color: 'var(--ink2)' }}>
            <td>i</td>
            <td>i ≤ {n}?</td>
            <td>sum</td>
          </tr>
        </thead>
        <tbody>
          {shown.map((r) => (
            <tr key={r.i} style={{ color: r.cond ? undefined : '#b8213a' }}>
              <td>{r.i}</td>
              <td>{r.cond ? 'true → run body' : 'false → exit'}</td>
              <td>{r.sum}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {done && (
        <div className="readout">
          <span style={{ color: '#0e9a63' }}>
            Prints {rows[rows.length - 1].sum}. The body ran {n} times; the condition was checked {n + 1} times.
          </span>
        </div>
      )}
      <div className="chips">
        <button className="on" disabled={done} onClick={() => setStep(step + 1)}>
          Next step
        </button>
        <button onClick={() => setStep(0)}>Reset</button>
      </div>
      <Slider
        label="Loop to n"
        v={n}
        set={(x) => {
          setN(x)
          setStep(0)
        }}
        min={1}
        max={8}
      />
    </div>
  )
}
