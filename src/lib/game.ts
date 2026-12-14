import type { Progress } from './types'

export const XP_PER_LESSON = 10
export const XP_PER_FIRST_TRY = 2
export const XP_PER_FIX = 3

export const LEVELS = [
  { at: 0, name: 'Sketchbook' },
  { at: 60, name: 'Doodler' },
  { at: 150, name: 'Moodboarder' },
  { at: 280, name: 'Trendsetter' },
  { at: 450, name: 'Aesthetic Icon' },
  { at: 680, name: 'Main Character' },
  { at: 980, name: 'Maths Muse' },
  { at: 1350, name: 'Legend Era' },
]

export function levelOf(xp: number) {
  let i = 0
  while (i + 1 < LEVELS.length && xp >= LEVELS[i + 1].at) i++
  const cur = LEVELS[i]
  const next = LEVELS[i + 1]
  const pct = next ? (xp - cur.at) / (next.at - cur.at) : 1
  return { n: i + 1, name: cur.name, next, pct, toNext: next ? next.at - xp : 0 }
}

/** Local date as YYYY-MM-DD (never UTC). */
export function today(d = new Date()) {
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${d.getFullYear()}-${m}-${day}`
}

function addDays(iso: string, n: number) {
  const [y, m, d] = iso.split('-').map(Number)
  return today(new Date(y, m - 1, d + n))
}

/** Consecutive days ending today (or yesterday, so the streak isn't "lost" until a full day is missed). */
export function streakOf(p: Progress) {
  const set = new Set(p.days)
  let day = today()
  if (!set.has(day)) day = addDays(day, -1)
  let s = 0
  while (set.has(day)) {
    s++
    day = addDays(day, -1)
  }
  return s
}

export function playedToday(p: Progress) {
  return p.days.includes(today())
}

export function xpToday(p: Progress) {
  return p.xpByDay[today()] ?? 0
}

/** Last 7 days, oldest first, for the week strip. */
export function week(p: Progress) {
  const set = new Set(p.days)
  const t = today()
  return Array.from({ length: 7 }, (_, i) => {
    const d = addDays(t, i - 6)
    const [y, m, dd] = d.split('-').map(Number)
    const label = new Date(y, m - 1, dd).toLocaleDateString('en-IN', { weekday: 'narrow' })
    return { d, label, on: set.has(d), isToday: d === t }
  })
}

export function award(p: Progress, xp: number): Progress {
  const t = today()
  return {
    ...p,
    xp: p.xp + xp,
    xpByDay: { ...p.xpByDay, [t]: (p.xpByDay[t] ?? 0) + xp },
    days: p.days.includes(t) ? p.days : [...p.days, t],
  }
}
