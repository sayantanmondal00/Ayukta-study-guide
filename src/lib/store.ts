import type { Progress } from './types'

/**
 * Everything the app saves goes through this one interface.
 *
 * Today: LocalStore keeps progress in the phone's browser.
 * Later (Vercel + database): write a RemoteStore that calls your API
 * (e.g. GET/PUT /api/progress) and swap it in at the bottom of this file.
 * Nothing else in the app needs to change.
 */
export interface ProgressStore {
  load(): Promise<Progress | null>
  save(p: Progress): Promise<void>
}

const KEY = 'ayu-maths-club/progress/v1'

class LocalStore implements ProgressStore {
  async load() {
    try {
      const raw = localStorage.getItem(KEY)
      return raw ? (JSON.parse(raw) as Progress) : null
    } catch {
      return null
    }
  }
  async save(p: Progress) {
    try {
      localStorage.setItem(KEY, JSON.stringify(p))
    } catch {
      /* storage blocked — the app still works for this session */
    }
  }
}

/*
// Example remote store for later. Pair with a Vercel function at /api/progress
// that reads/writes a row keyed by the signed-in user.
class RemoteStore implements ProgressStore {
  async load() {
    const r = await fetch('/api/progress', { credentials: 'include' })
    return r.ok ? ((await r.json()) as Progress) : null
  }
  async save(p: Progress) {
    await fetch('/api/progress', {
      method: 'PUT',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(p),
    })
  }
}
*/

export const store: ProgressStore = new LocalStore()

export function freshProgress(): Progress {
  return {
    version: 1,
    name: 'Ayukta',
    xp: 0,
    done: {},
    days: [],
    xpByDay: {},
    mistakes: [],
    dailyGoal: 30,
    onboarded: false,
  }
}
