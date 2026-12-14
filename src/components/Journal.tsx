import { useState } from 'react'
import type { Progress } from '../lib/types'
import { UNITS, findQuestion } from '../content'
import { Mochi } from './Mochi'
import { Inline } from './Rich'

export function Journal({ p, onReview }: { p: Progress; onReview: () => void }) {
  const [view, setView] = useState<'open' | 'fixed'>('open')
  const open = p.mistakes.filter((m) => !m.fixed)
  const fixed = p.mistakes.filter((m) => m.fixed)
  const list = view === 'open' ? open : fixed

  // which chapters have the most open mistakes
  const byUnit = UNITS.map((u) => ({ u, n: open.filter((m) => m.unitId === u.id).length }))
    .filter((x) => x.n > 0)
    .sort((a, b) => b.n - a.n)

  return (
    <div className="page">
      <h1>Oops journal</h1>
      <p className="sub">Every slip gets saved here with what went wrong. Fix them to turn them mint.</p>

      {open.length > 0 && (
        <div className="card" style={{ background: 'var(--soft2)', borderColor: 'transparent' }}>
          <h3>{open.length} to fix</h3>
          {byUnit.length > 0 && (
            <p className="note" style={{ margin: '4px 0 12px' }}>
              Most slips in: {byUnit.slice(0, 2).map((x) => `${x.u.title} (${x.n})`).join(', ')}
            </p>
          )}
          <button className="btn" onClick={onReview}>
            Fix my mistakes{open.length > 10 ? ' (10 at a time)' : ''}
          </button>
        </div>
      )}

      <div className="seg" role="tablist">
        <button role="tab" aria-selected={view === 'open'} className={view === 'open' ? 'on' : ''} onClick={() => setView('open')}>
          To fix ({open.length})
        </button>
        <button role="tab" aria-selected={view === 'fixed'} className={view === 'fixed' ? 'on' : ''} onClick={() => setView('fixed')}>
          Fixed ({fixed.length})
        </button>
      </div>

      {list.length === 0 ? (
        <div className="empty">
          <Mochi mood={view === 'open' ? 'happy' : 'think'} />
          <b>{view === 'open' ? 'Nothing to fix right now.' : 'No fixed mistakes yet.'}</b>
          <p>{view === 'open' ? 'Wrong answers in lessons land here automatically.' : 'Use “Fix my mistakes” to clear the ones you’ve saved.'}</p>
        </div>
      ) : (
        list.map((m) => {
          const loc = findQuestion(m.qid)
          return (
            <div key={m.qid} className={`card mist ${m.fixed ? 'fixed' : ''}`}>
              <div className="meta">
                <span>{loc ? `${loc.unit.title} · ${loc.module.title}` : 'Practice'}</span>
                <span>{new Date(m.at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}</span>
              </div>
              <p className="q">
                <Inline text={m.prompt} />
              </p>
              <p className="note" style={{ margin: '0 0 6px' }}>
                You said: {m.yourAnswer}
              </p>
              <div className="why">
                {m.fixed ? 'Fixed! ' : ''}
                <Inline text={m.why} />
              </div>
            </div>
          )
        })
      )}
    </div>
  )
}
