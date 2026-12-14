import { useEffect, useRef, useState } from 'react'
import type { Mistake, Progress, Question, Step } from './lib/types'
import { freshProgress, store } from './lib/store'
import { award, playedToday, streakOf, XP_PER_FIRST_TRY, XP_PER_FIX, XP_PER_LESSON } from './lib/game'
import { UNITS, findQuestion, unitTest } from './content'
import { Home } from './components/Home'
import { Lesson, type LessonResult } from './components/Lesson'
import { Results } from './components/Results'
import { Journal } from './components/Journal'
import { Me } from './components/Me'
import { Onboarding } from './components/Onboarding'
import { Flame, Gem, Home as HomeIcon, Book, User } from './components/Icons'

export interface Session {
  mode: 'lesson' | 'test' | 'review'
  title: string
  unitId: string
  moduleId?: string
  steps: Step[]
}

type Screen =
  | { name: 'tabs' }
  | { name: 'lesson'; session: Session }
  | { name: 'results'; session: Session; result: LessonResult; xp: number; streak: number; firstToday: boolean }

type Tab = 'learn' | 'journal' | 'me'

export default function App() {
  const [p, setP] = useState<Progress | null>(null)
  const [screen, setScreen] = useState<Screen>({ name: 'tabs' })
  const [tab, setTab] = useState<Tab>('learn')
  const scrollY = useRef(0)

  useEffect(() => {
    store.load().then((saved) => setP(saved ?? freshProgress()))
  }, [])

  const update = (next: Progress) => {
    setP(next)
    store.save(next)
  }

  if (!p) return null
  if (!p.onboarded) return <Onboarding onDone={(name, goal) => update({ ...p, name, dailyGoal: goal, onboarded: true })} />

  const start = (session: Session) => {
    scrollY.current = window.scrollY
    setScreen({ name: 'lesson', session })
    window.scrollTo(0, 0)
  }

  const recordMistake = (session: Session, q: Question, yourAnswer: string, why: string) => {
    const loc = findQuestion(q.id)
    const m: Mistake = {
      qid: q.id,
      moduleId: loc?.module.id ?? session.moduleId ?? '',
      unitId: loc?.unit.id ?? session.unitId,
      prompt: q.prompt,
      yourAnswer,
      why,
      at: Date.now(),
      fixed: false,
    }
    setP((cur) => {
      if (!cur) return cur
      // keep only the latest entry per question
      const next = { ...cur, mistakes: [m, ...cur.mistakes.filter((x) => x.qid !== q.id)].slice(0, 300) }
      store.save(next)
      return next
    })
  }

  const finish = (session: Session, result: LessonResult) => {
    setP((cur) => {
      if (!cur) return cur
      const firstToday = !playedToday(cur)
      let xp = 0
      let next = { ...cur }
      if (session.mode === 'lesson' && session.moduleId) {
        xp = XP_PER_LESSON + XP_PER_FIRST_TRY * result.firstTry
        const prev = next.done[session.moduleId] ?? 0
        next.done = { ...next.done, [session.moduleId]: Math.max(prev, result.accuracy) }
      } else if (session.mode === 'test') {
        xp = 5 + XP_PER_FIRST_TRY * result.firstTry
      } else {
        xp = XP_PER_FIX * result.fixed.length
        const fixed = new Set(result.fixed)
        next.mistakes = next.mistakes.map((m) => (fixed.has(m.qid) ? { ...m, fixed: true } : m))
      }
      next = award(next, xp)
      store.save(next)
      setScreen({ name: 'results', session, result, xp, streak: streakOf(next), firstToday })
      return next
    })
  }

  const backHome = () => {
    setScreen({ name: 'tabs' })
    requestAnimationFrame(() => window.scrollTo(0, scrollY.current))
  }

  if (screen.name === 'lesson')
    return (
      <Lesson
        key={screen.session.title + screen.session.steps.length}
        session={screen.session}
        onQuit={backHome}
        onMistake={(q, a, why) => recordMistake(screen.session, q, a, why)}
        onFinish={(r) => finish(screen.session, r)}
      />
    )

  if (screen.name === 'results')
    return (
      <Results
        session={screen.session}
        result={screen.result}
        xp={screen.xp}
        streak={screen.streak}
        firstToday={screen.firstToday}
        progress={p}
        onDone={backHome}
      />
    )

  const streak = streakOf(p)
  const reviewSession = (): Session | null => {
    const qs = p.mistakes
      .filter((m) => !m.fixed)
      .slice(0, 10)
      .map((m) => findQuestion(m.qid)?.question)
      .filter((q): q is Question => !!q)
    if (!qs.length) return null
    return { mode: 'review', title: 'Fix my mistakes', unitId: '', steps: qs }
  }

  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">Ayu's Study Club</div>
        <span className={`chip fire ${playedToday(p) ? '' : 'off'}`} title="Day streak">
          <Flame width={18} height={18} /> {streak}
        </span>
        <span className="chip gem" title="Total XP">
          <Gem width={18} height={18} /> {p.xp}
        </span>
      </header>
      <main className="main">
        {tab === 'learn' && (
          <Home
            p={p}
            onSubject={(id) => update({ ...p, subject: id })}
            onStart={(unitId, mod) =>
              start({ mode: 'lesson', title: mod.title, unitId, moduleId: mod.id, steps: mod.steps })
            }
            onTest={(unitId) => {
              const u = UNITS.find((x) => x.id === unitId)!
              start({ mode: 'test', title: `${u.title} test`, unitId, steps: unitTest(u) })
            }}
          />
        )}
        {tab === 'journal' && (
          <Journal
            p={p}
            onReview={() => {
              const s = reviewSession()
              if (s) start(s)
            }}
          />
        )}
        {tab === 'me' && <Me p={p} onChange={update} onReset={() => update({ ...freshProgress(), onboarded: false })} />}
      </main>
      <nav className="tabbar" aria-label="Main">
        {(
          [
            ['learn', 'Learn', HomeIcon],
            ['journal', 'Oops journal', Book],
            ['me', 'Me', User],
          ] as const
        ).map(([id, label, Icon]) => (
          <button
            key={id}
            className={`tab ${tab === id ? 'on' : ''}`}
            aria-current={tab === id}
            onClick={() => {
              setTab(id)
              window.scrollTo(0, 0)
            }}
          >
            <Icon />
            {label}
          </button>
        ))}
      </nav>
    </div>
  )
}
