import { useState } from 'react'
import { Mochi } from './Mochi'

const GOALS = [
  { xp: 20, label: 'Chill', sub: '1 lesson a day' },
  { xp: 30, label: 'Steady', sub: '2 lessons a day' },
  { xp: 50, label: 'Serious', sub: '3–4 lessons a day' },
]

export function Onboarding({ onDone }: { onDone: (name: string, goal: number) => void }) {
  const [step, setStep] = useState(0)
  const [name, setName] = useState('Ayukta')
  const [goal, setGoal] = useState(30)

  if (step === 0)
    return (
      <div className="onb">
        <Mochi mood="cheer" />
        <h1>Hi! I'm Mochi.</h1>
        <p>I'll walk you through Class 9 Maths, Physics and Computer in tiny lessons, with puzzles, sliders and quick quizzes. Get something wrong and I'll show you exactly where it slipped.</p>
        <input aria-label="Your name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" />
        <button className="btn" disabled={!name.trim()} onClick={() => setStep(1)}>
          That's me
        </button>
      </div>
    )

  return (
    <div className="onb">
      <Mochi mood="think" />
      <h1>Pick a daily goal, {name.trim().split(' ')[0]}</h1>
      <p>Hit it each day to keep your streak glowing. You can change it later.</p>
      <div className="opts">
        {GOALS.map((g) => (
          <button key={g.xp} className={`opt ${goal === g.xp ? 'sel' : ''}`} onClick={() => setGoal(g.xp)}>
            <span style={{ flex: 1 }}>{g.label}</span>
            <span className="note">
              {g.sub} · {g.xp} XP
            </span>
          </button>
        ))}
      </div>
      <button className="btn" onClick={() => onDone(name.trim(), goal)}>
        Start learning
      </button>
    </div>
  )
}
