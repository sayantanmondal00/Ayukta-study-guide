import { useState } from 'react'
import type { Progress } from '../lib/types'
import { SUBJECTS } from '../content'
import { levelOf, streakOf, week } from '../lib/game'
import { Mochi } from './Mochi'

export function Me({ p, onChange, onReset }: { p: Progress; onChange: (p: Progress) => void; onReset: () => void }) {
  const [confirm, setConfirm] = useState(false)
  const [sub, setSub] = useState(p.subject ?? 'maths')
  const UNITS = (SUBJECTS.find((s) => s.id === sub) ?? SUBJECTS[0]).units
  const lvl = levelOf(p.xp)
  const doneIds = Object.keys(p.done)
  const accs = Object.values(p.done)
  const avg = accs.length ? Math.round((accs.reduce((a, b) => a + b, 0) / accs.length) * 100) : 0
  const open = p.mistakes.filter((m) => !m.fixed).length

  return (
    <div className="page">
      <h1>{p.name}</h1>
      <p className="sub">Your glow-up so far.</p>

      <div className="levelcard">
        <Mochi mood="cheer" />
        <div>
          <small>Level {lvl.n}</small>
          <h2>{lvl.name}</h2>
          <div className="xpbar">
            <i style={{ width: `${lvl.pct * 100}%` }} />
          </div>
          <small>{lvl.next ? `${lvl.toNext} XP to ${lvl.next.name}` : 'Top level reached!'}</small>
        </div>
      </div>

      <div className="grid2">
        <div className="tile">
          <b style={{ color: 'var(--butter-d)' }}>{streakOf(p)}</b>
          <small>day streak</small>
        </div>
        <div className="tile">
          <b style={{ color: 'var(--lilac-d)' }}>{p.xp}</b>
          <small>total XP</small>
        </div>
        <div className="tile">
          <b style={{ color: 'var(--pink)' }}>{doneIds.length}</b>
          <small>lessons done</small>
        </div>
        <div className="tile">
          <b style={{ color: 'var(--mint-d)' }}>{accs.length ? `${avg}%` : '–'}</b>
          <small>first-try accuracy</small>
        </div>
      </div>

      <div className="card">
        <h3 style={{ marginBottom: 8 }}>This week</h3>
        <div className="weekstrip">
          {week(p).map((d) => (
            <div key={d.d} className={`${d.on ? 'on' : ''} ${d.isToday ? 'today' : ''}`}>
              {d.label}
              <span>{d.on ? '✓' : ''}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="card bars">
        <h3 style={{ marginBottom: 10 }}>Chapters</h3>
        <div className="seg" role="tablist">
          {SUBJECTS.map((s) => (
            <button key={s.id} role="tab" aria-selected={sub === s.id} className={sub === s.id ? 'on' : ''} onClick={() => setSub(s.id)}>
              {s.name}
            </button>
          ))}
        </div>
        {UNITS.map((u) => {
          const mods = u.sections.flatMap((s) => s.modules)
          const n = mods.filter((m) => m.id in p.done).length
          return (
            <div className="b" key={u.id} style={{ ['--c' as string]: u.color }}>
              <span>{u.title}</span>
              <span className="t">
                <i style={{ width: `${(n / mods.length) * 100}%` }} />
              </span>
              <span className="v">
                {n}/{mods.length}
              </span>
            </div>
          )
        })}
        {open > 0 && <p className="note">{open} saved mistakes waiting in your Oops journal.</p>}
      </div>

      <div className="card">
        <h3 style={{ marginBottom: 10 }}>Daily goal</h3>
        <div className="goalpick">
          {[20, 30, 50, 80].map((g) => (
            <button key={g} className={p.dailyGoal === g ? 'on' : ''} onClick={() => onChange({ ...p, dailyGoal: g })}>
              {g} XP
            </button>
          ))}
        </div>
      </div>

      <div className="card">
        <h3>Progress is saved on this phone</h3>
        <p className="note" style={{ margin: '6px 0 10px' }}>
          Clearing the browser’s data will erase it. Syncing across devices comes later.
        </p>
        <button className="linkbtn" style={{ color: 'var(--red)', padding: 0 }} onClick={() => setConfirm(true)}>
          Reset all progress
        </button>
      </div>

      {confirm && (
        <div className="scrim" onClick={() => setConfirm(false)}>
          <div className="sheet" role="dialog" aria-label="Reset progress?" onClick={(e) => e.stopPropagation()}>
            <h3>Reset everything?</h3>
            <p>This erases XP, streak, finished lessons and the Oops journal on this phone. It can’t be undone.</p>
            <div style={{ display: 'grid', gap: 12 }}>
              <button className="btn ghost" onClick={() => setConfirm(false)}>
                Keep my progress
              </button>
              <button className="btn red" onClick={onReset}>
                Reset all progress
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
