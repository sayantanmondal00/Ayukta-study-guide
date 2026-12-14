import { useMemo, useState } from 'react'
import type { MCQOption, Question, Step } from '../lib/types'
import type { Session } from '../App'
import { Rich, Inline } from './Rich'
import { Mochi } from './Mochi'
import { Bulb, Check, Close, Cup, Sparkle } from './Icons'
import { Widget } from '../widgets'
import { Figure } from './Figures'

export interface LessonResult {
  questions: number
  firstTry: number
  accuracy: number
  fixed: string[]
  bestCombo: number
}

interface Props {
  session: Session
  onQuit: () => void
  onMistake: (q: Question, yourAnswer: string, why: string) => void
  onFinish: (r: LessonResult) => void
}

type Verdict = { ok: boolean; why: string; answer: string; yours: string } | null

const PRAISE = ['Nailed it!', 'Slay!', 'Iconic.', 'Big brain moment!', 'Ate that.', 'Perfect!', 'You got it!', 'Chef’s kiss!']

function shuffle<T>(arr: T[], seed: string) {
  let h = 0
  for (const c of seed) h = (h * 31 + c.charCodeAt(0)) | 0
  const a = arr.slice()
  for (let i = a.length - 1; i > 0; i--) {
    h = (h * 1103515245 + 12345) | 0
    const j = Math.abs(h) % (i + 1)
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

/** Accepts "12", "-3.5", "3/4", "1,200" */
function parseNum(s: string): number | null {
  const t = s.replace(/,/g, '').replace(/\s/g, '').replace('−', '-')
  if (!t) return null
  if (/^-?\d+(\.\d+)?\/-?\d+(\.\d+)?$/.test(t)) {
    const [a, b] = t.split('/').map(Number)
    return b === 0 ? null : a / b
  }
  const n = Number(t)
  return Number.isFinite(n) ? n : null
}

function correctText(q: Question) {
  if (q.kind === 'mcq') return q.options.find((o) => o.ok)!.t
  if (q.kind === 'tf') return q.answer ? 'True' : 'False'
  return `${q.answer}${q.unit ? ' ' + q.unit : ''}`
}

export function Lesson({ session, onQuit, onMistake, onFinish }: Props) {
  const steps = session.steps
  const [queue, setQueue] = useState<number[]>(() => steps.map((_, i) => i))
  const [pos, setPos] = useState(0)
  const [cleared, setCleared] = useState(0)
  const [missed, setMissed] = useState<Set<number>>(new Set())
  const [fixed, setFixed] = useState<string[]>([])
  const [combo, setCombo] = useState(0)
  const [bestCombo, setBestCombo] = useState(0)
  const [sel, setSel] = useState<string>('')
  const [verdict, setVerdict] = useState<Verdict>(null)
  const [walk, setWalk] = useState(0) // 0 = closed, n = steps revealed
  const [quitAsk, setQuitAsk] = useState(false)
  const [attempt, setAttempt] = useState(0)

  const idx = queue[pos]
  const step: Step = steps[idx]
  const isQ = step.kind !== 'learn'
  const pct = cleared / steps.length

  const opts = useMemo<MCQOption[]>(
    () => (step.kind === 'mcq' ? shuffle(step.options, step.id + attempt) : []),
    [step, attempt],
  )

  const advance = (wasCleared: boolean) => {
    const nextCleared = cleared + (wasCleared ? 1 : 0)
    setVerdict(null)
    setSel('')
    setWalk(0)
    if (pos + 1 >= queue.length) {
      const qIdx = steps.map((s, i) => (s.kind !== 'learn' ? i : -1)).filter((i) => i >= 0)
      const firstTry = qIdx.filter((i) => !missed.has(i)).length
      onFinish({
        questions: qIdx.length,
        firstTry,
        accuracy: qIdx.length ? firstTry / qIdx.length : 1,
        fixed,
        bestCombo,
      })
      return
    }
    setCleared(nextCleared)
    setPos(pos + 1)
    setAttempt((a) => a + 1)
    window.scrollTo(0, 0)
  }

  const check = () => {
    if (step.kind === 'learn') return
    const q = step
    let ok = false
    let why = ''
    let yours = sel
    if (q.kind === 'mcq') {
      const o = opts.find((x) => x.t === sel)!
      ok = !!o.ok
      why = o.why ?? 'Look again at what the question is really asking.'
    } else if (q.kind === 'tf') {
      ok = (sel === 'true') === q.answer
      yours = sel === 'true' ? 'True' : 'False'
      why = q.why
    } else {
      const v = parseNum(sel)
      const tol = q.tol ?? 0.01
      if (v === null) {
        why = 'That isn’t a number I can read. Try digits like 12, 3.5 or 3/4.'
      } else {
        ok = Math.abs(v - q.answer) <= tol + 1e-9
        why = q.traps?.find((t) => Math.abs(t.v - v) <= tol + 1e-9)?.why ?? q.hint
      }
    }
    if (ok) {
      const c = combo + 1
      setCombo(c)
      setBestCombo(Math.max(bestCombo, c))
      if (session.mode === 'review') setFixed((f) => [...f, q.id])
    } else {
      setCombo(0)
      setMissed((m) => new Set(m).add(idx))
      setQueue((qq) => [...qq, idx]) // comes back at the end
      onMistake(q, yours, why)
    }
    setVerdict({ ok, why, answer: correctText(q), yours })
  }

  const canCheck = isQ && sel.trim() !== ''

  return (
    <div className="lesson">
      <div className="lbar">
        <button className="x" aria-label="Quit lesson" onClick={() => setQuitAsk(true)}>
          <Close />
        </button>
        <div className="prog" role="progressbar" aria-valuenow={Math.round(pct * 100)} aria-valuemin={0} aria-valuemax={100}>
          <i style={{ width: `${Math.max(4, pct * 100)}%` }} />
        </div>
        <span className="combo">{combo >= 3 ? `${combo} in a row` : ''}</span>
      </div>

      <div className="stage" key={pos}>
        {step.kind === 'learn' ? (
          <>
            <div className="kicker">
              <Bulb /> {session.mode === 'lesson' ? session.title : 'Learn'}
            </div>
            <h2>{step.title}</h2>
            <Rich text={step.body} />
            {step.code && <pre className="code">{step.code}</pre>}
            {step.widget && <Widget id={step.widget} />}
            {step.irl && (
              <div className="irl">
                <Cup />
                <Inline text={step.irl} />
              </div>
            )}
          </>
        ) : (
          <>
            <div className="kicker">
              <Sparkle /> {missed.has(idx) && pos >= steps.length ? 'Second chance' : session.mode === 'review' ? 'Fix it' : 'Quick check'}
            </div>
            {step.figure && (
              <div className="fig">
                <Figure id={step.figure} />
              </div>
            )}
            <p className="prompt">
              <Inline text={step.prompt} />
            </p>
            {step.code && <pre className="code">{step.code}</pre>}
            {step.kind === 'mcq' && (
              <div className="opts">
                {opts.map((o, i) => {
                  const cls =
                    verdict && o.ok ? 'right' : verdict && sel === o.t && !o.ok ? 'wrong' : sel === o.t ? 'sel' : ''
                  return (
                    <button key={o.t} className={`opt ${cls}`} disabled={!!verdict} onClick={() => setSel(o.t)}>
                      <span className="k">{'ABCD'[i]}</span>
                      <span>
                        <Inline text={o.t} />
                      </span>
                    </button>
                  )
                })}
              </div>
            )}
            {step.kind === 'tf' && (
              <div className="tfrow">
                {(['true', 'false'] as const).map((v) => {
                  const isAns = (v === 'true') === step.answer
                  const cls = verdict && isAns ? 'right' : verdict && sel === v ? 'wrong' : sel === v ? 'sel' : ''
                  return (
                    <button key={v} className={`opt ${cls}`} disabled={!!verdict} onClick={() => setSel(v)}>
                      {v === 'true' ? 'True' : 'False'}
                    </button>
                  )
                })}
              </div>
            )}
            {step.kind === 'num' && (
              <>
                <input
                  className="numin"
                  inputMode="decimal"
                  autoComplete="off"
                  aria-label="Your answer"
                  placeholder="Type your answer"
                  value={sel}
                  disabled={!!verdict}
                  onChange={(e) => setSel(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && canCheck && !verdict && check()}
                />
                {step.unit && <div className="unit">in {step.unit}</div>}
                <div className="note" style={{ textAlign: 'center', marginTop: 8 }}>
                  Decimals and fractions like 3/4 both work.
                </div>
              </>
            )}
          </>
        )}
      </div>

      {/* bottom dock */}
      {!verdict && (
        <div className="dock">
          {step.kind === 'learn' ? (
            <button className="btn" onClick={() => advance(true)}>
              Continue
            </button>
          ) : (
            <button className="btn" disabled={!canCheck} onClick={check}>
              Check
            </button>
          )}
        </div>
      )}
      {verdict && isQ && (
        <div className={`dock ${verdict.ok ? 'good' : 'bad'}`} role="status">
          <div className="verdict">
            <span className="badge" style={{ color: verdict.ok ? 'var(--mint)' : 'var(--red)' }}>
              {verdict.ok ? <Check /> : <Close />}
            </span>
            <div>
              <h4>{verdict.ok ? PRAISE[(pos + idx) % PRAISE.length] : 'Not quite — here’s the slip'}</h4>
              {!verdict.ok && (
                <>
                  <p>
                    <Inline text={verdict.why} />
                  </p>
                  <p className="ans">
                    Correct answer: <Inline text={verdict.answer} />
                  </p>
                </>
              )}
            </div>
          </div>
          <div className="row">
            <button className="btn ghost small" onClick={() => setWalk(1)}>
              {verdict.ok ? 'See why' : 'Step by step'}
            </button>
            <button className={`btn ${verdict.ok ? 'mint' : 'red'}`} onClick={() => advance(verdict.ok)}>
              {verdict.ok ? 'Continue' : 'Got it'}
            </button>
          </div>
        </div>
      )}

      {walk > 0 && step.kind !== 'learn' && (
        <div className="scrim" onClick={() => setWalk(0)}>
          <div className="sheet walk" role="dialog" aria-label="Step-by-step solution" onClick={(e) => e.stopPropagation()}>
            <div className="tip" style={{ marginTop: 0, marginBottom: 12 }}>
              <Mochi mood="think" />
              <div className="bubble">Let’s do it together, one step at a time.</div>
            </div>
            <ol>
              {step.steps.slice(0, walk).map((s, i) => (
                <li key={i}>
                  <Inline text={s} />
                </li>
              ))}
            </ol>
            {walk < step.steps.length ? (
              <button className="btn lilac" onClick={() => setWalk(walk + 1)}>
                Next step
              </button>
            ) : (
              <button className="btn" onClick={() => setWalk(0)}>
                Makes sense
              </button>
            )}
          </div>
        </div>
      )}

      {quitAsk && (
        <div className="scrim" onClick={() => setQuitAsk(false)}>
          <div className="sheet" role="dialog" aria-label="Quit lesson?" onClick={(e) => e.stopPropagation()}>
            <div className="tip" style={{ marginTop: 0 }}>
              <Mochi mood="oops" />
              <div className="bubble">Wait! You’re {Math.round(pct * 100)}% through. Leaving now loses this lesson’s progress.</div>
            </div>
            <div style={{ display: 'grid', gap: 12, marginTop: 18 }}>
              <button className="btn" onClick={() => setQuitAsk(false)}>
                Keep going
              </button>
              <button className="linkbtn" onClick={onQuit}>
                Quit lesson
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
