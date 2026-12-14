import type { Module, Question, Unit } from '../lib/types'
import { u1 } from './u1'
import { u2 } from './u2'
import { u3 } from './u3'
import { u4 } from './u4'
import { u5, u6 } from './u5u6'
import { u7, u8 } from './u7u8'
import { PHYSICS } from './physics'
import { COMPUTER } from './computer'

export interface Subject {
  id: string
  name: string
  blurb: string
  color: string
  units: Unit[]
}

export const SUBJECTS: Subject[] = [
  { id: 'maths', name: 'Maths', blurb: '8 chapters', color: '#ff3ea5', units: [u1, u2, u3, u4, u5, u6, u7, u8] },
  { id: 'physics', name: 'Physics', blurb: '8 chapters', color: '#3a7bff', units: PHYSICS },
  { id: 'computer', name: 'Computer', blurb: '10 units · Java', color: '#1fcf8a', units: COMPUTER },
]

/** Every unit from every subject (ids are unique across subjects). */
export const UNITS: Unit[] = SUBJECTS.flatMap((s) => s.units)

export const subjectOf = (unitId: string) => SUBJECTS.find((s) => s.units.some((u) => u.id === unitId)) ?? SUBJECTS[0]

type Loc = { unit: Unit; module: Module; question: Question }
const INDEX = new Map<string, Loc>()
for (const unit of UNITS)
  for (const s of unit.sections)
    for (const module of s.modules)
      for (const step of module.steps) if (step.kind !== 'learn') INDEX.set(step.id, { unit, module, question: step })

export const findQuestion = (id: string) => INDEX.get(id)

/** A chapter test: up to 10 random questions from across the whole chapter. */
export function unitTest(u: Unit, n = 10): Question[] {
  const qs = u.sections.flatMap((s) => s.modules.flatMap((m) => m.steps.filter((x): x is Question => x.kind !== 'learn')))
  const a = qs.slice()
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a.slice(0, n)
}
