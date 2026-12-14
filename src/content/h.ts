import type { Learn, MCQ, NumQ, TFQ, WidgetId } from '../lib/types'

/** Learn card */
export const L = (title: string, body: string, o: { widget?: WidgetId; irl?: string; code?: string } = {}): Learn => ({ kind: 'learn', title, body, ...o })

/** Attach a code block to any question: C(code, M(...)) */
export const C = <Q extends { code?: string }>(code: string, q: Q): Q => ({ ...q, code })

/** Multiple choice: right answer first (it gets shuffled), then [wrong option, the mistake behind it]. */
export const M = (id: string, prompt: string, right: string, wrongs: [string, string][], steps: string[], figure?: string): MCQ => ({
  kind: 'mcq',
  id,
  prompt,
  options: [{ t: right, ok: true }, ...wrongs.map(([t, why]) => ({ t, why }))],
  steps,
  figure,
})

/** Number answer, with common wrong answers ("traps") mapped to the mistake behind them. */
export const N = (
  id: string,
  prompt: string,
  answer: number,
  hint: string,
  traps: [number, string][],
  steps: string[],
  o: { unit?: string; tol?: number; figure?: string } = {},
): NumQ => ({ kind: 'num', id, prompt, answer, hint, traps: traps.map(([v, why]) => ({ v, why })), steps, ...o })

/** True / false. `why` explains what's wrong with picking the other answer. */
export const T = (id: string, prompt: string, answer: boolean, why: string, steps: string[], figure?: string): TFQ => ({
  kind: 'tf',
  id,
  prompt,
  answer,
  why,
  steps,
  figure,
})
