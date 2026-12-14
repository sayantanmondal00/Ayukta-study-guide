import { useMemo } from 'react'
import type { Progress } from '../lib/types'
import type { Session } from '../App'
import type { LessonResult } from './Lesson'
import { levelOf } from '../lib/game'
import { Mochi } from './Mochi'
import { Star } from './Icons'

const COLORS = ['#ff3ea5', '#b49cff', '#9ff0ff', '#ffd93d', '#ffb3e6']

export function Results({
  session,
  result,
  xp,
  streak,
  firstToday,
  progress,
  onDone,
}: {
  session: Session
  result: LessonResult
  xp: number
  streak: number
  firstToday: boolean
  progress: Progress
  onDone: () => void
}) {
  const acc = Math.round(result.accuracy * 100)
  const lvlNow = levelOf(progress.xp)
  const lvlBefore = levelOf(progress.xp - xp)
  const levelUp = lvlNow.n > lvlBefore.n
  const bits = useMemo(
    () =>
      Array.from({ length: 46 }, (_, i) => ({
        left: Math.random() * 100,
        delay: Math.random() * 0.8,
        dur: 2.2 + Math.random() * 1.6,
        c: COLORS[i % COLORS.length],
        r: Math.random() > 0.5 ? '50%' : '2px',
      })),
    [],
  )

  const title =
    session.mode === 'review'
      ? result.fixed.length
        ? 'Mistakes fixed!'
        : 'Good practice'
      : acc === 100
        ? 'Flawless!'
        : acc >= 70
          ? 'Lesson done!'
          : 'You finished it!'

  const line =
    session.mode === 'review'
      ? `${result.fixed.length} mistake${result.fixed.length === 1 ? '' : 's'} moved to your fixed list.`
      : acc === 100
        ? 'Every answer right first time. That’s a gold-star sticker.'
        : acc >= 70
          ? 'Solid work. The ones you missed are saved in your Oops journal.'
          : 'Tricky one — and you still got there. Your slips are saved in the Oops journal to revisit.'

  return (
    <div className="done-screen">
      <div className="glitter" aria-hidden>
        {bits.map((b, i) => (
          <i
            key={i}
            style={{ left: `${b.left}%`, background: b.c, borderRadius: b.r, animationDuration: `${b.dur}s`, animationDelay: `${b.delay}s` }}
          />
        ))}
      </div>
      {session.mode === 'lesson' ? (
        <div className="sticker" aria-label="Holographic sticker earned">
          {acc === 100 ? <Star style={{ color: '#fff' }} /> : <Mochi mood="cheer" className="" />}
        </div>
      ) : (
        <Mochi mood="cheer" />
      )}
      <h1>{title}</h1>
      <p style={{ margin: 0, color: 'var(--ink2)', fontWeight: 600 }}>{line}</p>
      <div className="stats">
        <div className="stat" style={{ ['--c' as string]: 'var(--butter-d)' }}>
          <small>XP earned</small>
          <b>+{xp}</b>
        </div>
        <div className="stat" style={{ ['--c' as string]: 'var(--mint)' }}>
          <small>{session.mode === 'review' ? 'Fixed' : 'First try'}</small>
          <b>{session.mode === 'review' ? result.fixed.length : `${acc}%`}</b>
        </div>
        <div className="stat" style={{ ['--c' as string]: 'var(--pink)' }}>
          <small>Streak</small>
          <b>{streak}d</b>
        </div>
      </div>
      {firstToday && <p className="note">Streak extended to {streak} day{streak === 1 ? '' : 's'}. See you tomorrow!</p>}
      {levelUp && (
        <p style={{ fontWeight: 800, color: 'var(--lilac-d)', margin: 0 }}>
          Level up! You’re now a {lvlNow.name}.
        </p>
      )}
      {result.bestCombo >= 5 && <p className="note">Best combo: {result.bestCombo} in a row.</p>}
      <button className="btn" onClick={onDone} style={{ marginTop: 8 }}>
        Continue
      </button>
    </div>
  )
}
