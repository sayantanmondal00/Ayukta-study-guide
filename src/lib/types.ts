// ---------- Content model ----------

export type WidgetId =
  | 'numberline'
  | 'cigrowth'
  | 'squaretiles'
  | 'pythagoras'
  | 'trig'
  | 'coordgrid'
  | 'circlechord'
  | 'vernier'
  | 'motiongraph'
  | 'pressure'
  | 'buoyancy'
  | 'mirror'
  | 'soundband'
  | 'incdec'
  | 'looptrace'

/** A teaching card. `body` supports **bold**, ==highlight== and line breaks. */
export interface Learn {
  kind: 'learn'
  title: string
  body: string
  widget?: WidgetId
  /** Java (or other) code shown in a dark code block. */
  code?: string
  /** A short real-life example shown in a tinted "irl" box. */
  irl?: string
}

interface QBase {
  id: string
  prompt: string
  /** Worked solution, one step per line, shown in the step-by-step walkthrough. */
  steps: string[]
  /** Optional little figure, drawn from a small SVG library. */
  figure?: string
  /** Optional code block shown under the prompt. */
  code?: string
}

export interface MCQOption {
  t: string
  ok?: boolean
  /** For a wrong option: the exact misconception that leads to it. */
  why?: string
}

export interface MCQ extends QBase {
  kind: 'mcq'
  options: MCQOption[]
}

export interface NumQ extends QBase {
  kind: 'num'
  answer: number
  /** Accepted absolute error (default 0.01). */
  tol?: number
  unit?: string
  /** Common wrong answers mapped to the misconception behind them. */
  traps?: { v: number; why: string }[]
  /** Generic hint when the wrong answer isn't one of the traps. */
  hint: string
}

export interface TFQ extends QBase {
  kind: 'tf'
  answer: boolean
  /** Why the opposite answer is a mistake. */
  why: string
}

export type Question = MCQ | NumQ | TFQ
export type Step = Learn | Question

export interface Module {
  id: string
  title: string
  blurb: string
  steps: Step[]
}

export interface Section {
  title: string
  modules: Module[]
}

export interface Unit {
  id: string
  n: number
  title: string
  tagline: string
  /** Banner colour for the unit. */
  color: string
  ink: string
  sections: Section[]
}

// ---------- Progress model (this is what gets saved) ----------

export interface Mistake {
  qid: string
  moduleId: string
  unitId: string
  prompt: string
  yourAnswer: string
  why: string
  at: number
  fixed: boolean
}

export interface Progress {
  version: 1
  name: string
  xp: number
  /** moduleId → best accuracy 0..1 */
  done: Record<string, number>
  /** YYYY-MM-DD local dates with at least one finished lesson */
  days: string[]
  /** XP earned per local day */
  xpByDay: Record<string, number>
  mistakes: Mistake[]
  dailyGoal: number
  onboarded: boolean
  /** Last subject open on the Learn tab */
  subject?: string
}
