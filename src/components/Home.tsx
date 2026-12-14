import { useState } from 'react'
import type { Module, Progress, Unit } from '../lib/types'
import { SUBJECTS } from '../content'
import { xpToday } from '../lib/game'
import { Mochi, type Mood } from './Mochi'
import { Check, Lock, Play, Star, Trophy } from './Icons'

interface Props {
  p: Progress
  onSubject: (id: string) => void
  onStart: (unitId: string, m: Module) => void
  onTest: (unitId: string) => void
}

type Pick = { unit: Unit; mod: Module; state: 'done' | 'next' | 'locked' }

export function Home({ p, onSubject, onStart, onTest }: Props) {
  const subject = SUBJECTS.find((s) => s.id === p.subject) ?? SUBJECTS[0]
  const UNITS = subject.units
  const [pick, setPick] = useState<Pick | null>(null)
  const [active, setActive] = useState<string | null>(null)
  const today = xpToday(p)
  const pct = Math.min(1, today / p.dailyGoal)
  const first = p.name.split(' ')[0]

  const jump = (id: string) => {
    setActive(id)
    document.getElementById(`u-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <>
      <section className="hello">
        <div>
          <h1>Hey {first}!</h1>
          <p>{pct >= 1 ? 'Daily goal smashed. Anything extra is bonus glow.' : 'One tiny lesson keeps the streak alive.'}</p>
        </div>
        <Mochi mood={pct >= 1 ? 'cheer' : 'happy'} className="mochi" />
      </section>
      <div className="goal">
        <svg className="ring" viewBox="0 0 54 54" aria-hidden>
          <circle cx="27" cy="27" r="22" fill="none" stroke="var(--line)" strokeWidth="7" />
          {pct > 0 && <circle
            cx="27"
            cy="27"
            r="22"
            fill="none"
            stroke="var(--pink)"
            strokeWidth="7"
            strokeLinecap="round"
            strokeDasharray={`${pct * 138.2} 200`}
            transform="rotate(-90 27 27)"
          />}
          {pct >= 1 && <path d="M18 27l6 6 12-12" fill="none" stroke="var(--pink)" strokeWidth="4" strokeLinecap="round" />}
        </svg>
        <div>
          <b>
            Daily goal: {Math.min(today, p.dailyGoal)} / {p.dailyGoal} XP
          </b>
          <small>{pct >= 1 ? 'Done for today' : `${p.dailyGoal - today} XP to go`}</small>
        </div>
      </div>

      <div className="subjects" role="tablist" aria-label="Subjects">
        {SUBJECTS.map((s) => {
          const mods = s.units.flatMap((u) => u.sections.flatMap((x) => x.modules))
          const n = mods.filter((m) => m.id in p.done).length
          return (
            <button
              key={s.id}
              role="tab"
              aria-selected={s.id === subject.id}
              className={s.id === subject.id ? 'on' : ''}
              style={{ ['--sc' as string]: s.color }}
              onClick={() => {
                onSubject(s.id)
                setActive(null)
                window.scrollTo(0, 0)
              }}
            >
              {s.name}
              <small>
                {n}/{mods.length} done
              </small>
            </button>
          )
        })}
      </div>

      <nav className="unitnav" aria-label="Chapters">
        {UNITS.map((u) => (
          <button key={u.id} className={(active ?? UNITS[0].id) === u.id ? 'on' : ''} onClick={() => jump(u.id)}>
            {u.n}. {u.title}
          </button>
        ))}
      </nav>

      {UNITS.map((u) => (
        <UnitPath key={u.id} unit={u} p={p} onPick={setPick} onTest={() => onTest(u.id)} />
      ))}

      {pick && (
        <div className="scrim" onClick={() => setPick(null)}>
          <div className="sheet" role="dialog" aria-label={pick.mod.title} onClick={(e) => e.stopPropagation()}>
            <small className="note">
              {subject.name} · {pick.unit.n}. {pick.unit.title}
            </small>
            <h3>{pick.mod.title}</h3>
            <p>
              {pick.state === 'locked'
                ? 'This lesson unlocks after the ones before it. You can jump ahead if your class is already here.'
                : pick.mod.blurb}
            </p>
            <p className="note" style={{ marginTop: -8 }}>
              {pick.mod.steps.filter((s) => s.kind === 'learn').length} mini lessons ·{' '}
              {pick.mod.steps.filter((s) => s.kind !== 'learn').length} questions
              {pick.state === 'done' && ` · best ${Math.round((p.done[pick.mod.id] ?? 0) * 100)}%`}
            </p>
            <button
              className={`btn ${pick.state === 'locked' ? 'lilac' : ''}`}
              onClick={() => {
                const { unit, mod } = pick
                setPick(null)
                onStart(unit.id, mod)
              }}
            >
              {pick.state === 'done' ? 'Practise again' : pick.state === 'locked' ? 'Jump ahead' : 'Start lesson'}
            </button>
          </div>
        </div>
      )}
    </>
  )
}

const MOODS: Mood[] = ['happy', 'think', 'wow', 'cheer']

function UnitPath({ unit, p, onPick, onTest }: { unit: Unit; p: Progress; onPick: (x: Pick) => void; onTest: () => void }) {
  const all = unit.sections.flatMap((s) => s.modules)
  const nextIdx = all.findIndex((m) => !(m.id in p.done))
  const doneCount = all.filter((m) => m.id in p.done).length
  let i = -1

  return (
    <section id={`u-${unit.id}`} style={{ scrollMarginTop: 70 }}>
      <div className="banner" style={{ ['--bc' as string]: unit.color, ['--bink' as string]: unit.ink }}>
        <div>
          <small>
            {unit.id.startsWith('c') ? 'Unit' : 'Chapter'} {unit.n} · {doneCount}/{all.length} done
          </small>
          <h2>{unit.title}</h2>
          <p>{unit.tagline}</p>
        </div>
        <button className="test" onClick={onTest} aria-label={`Chapter test for ${unit.title}`}>
          <Trophy />
          Test
        </button>
      </div>
      {unit.sections.map((sec, si) => (
        <div key={sec.title}>
          {unit.sections.length > 1 && <div className="sectionlabel">{sec.title}</div>}
          <div className="path">
            {sec.modules.map((m) => {
              i++
              const state: Pick['state'] = m.id in p.done ? 'done' : i === nextIdx ? 'next' : 'locked'
              const x = Math.round(Math.sin(i * 0.95) * 68)
              const acc = p.done[m.id] ?? 0
              return (
                <div className="node-wrap" key={m.id} style={{ transform: `translateX(${x}px)` }}>
                  {state === 'next' && <span className="start-tag">Start</span>}
                  <button
                    className={`node ${state}`}
                    aria-label={`${m.title}${state === 'done' ? ', done' : state === 'locked' ? ', locked' : ', next up'}`}
                    onClick={() => onPick({ unit, mod: m, state })}
                  >
                    {state === 'done' ? <Check /> : state === 'next' ? <Play /> : <Lock />}
                    {state === 'done' && acc >= 0.99 && <Star className="stars" style={{ color: 'var(--butter)' }} />}
                  </button>
                </div>
              )
            })}
            {si % 2 === 0 && sec.modules.length > 2 && (
              <Mochi
                mood={MOODS[(unit.n + si) % MOODS.length]}
                className="path-mochi"
                style={{ top: '35%', [si % 4 === 0 ? 'right' : 'left']: 8 }}
              />
            )}
          </div>
        </div>
      ))}
    </section>
  )
}
