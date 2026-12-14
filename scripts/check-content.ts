// Sanity-checks every lesson: run with `npx tsx scripts/check-content.ts`
import { UNITS } from '../src/content'
const FIGS = ['iso', 'midpoint', 'right68', 'ladder', 'para', 'chord', 'heron', 'cuboid', 'trig345', 'vtgraph']
const unitIds = new Set<string>()
const modIds = new Set<string>()
const ids = new Set<string>()
let mods = 0, qs = 0, learns = 0, errs = 0
const err = (m: string) => { errs++; console.log('✗', m) }
for (const u of UNITS) { if (unitIds.has(u.id)) err(`dup unit ${u.id}`); unitIds.add(u.id) }
for (const u of UNITS) for (const s of u.sections) for (const m of s.modules) {
  mods++
  if (modIds.has(m.id)) err(`dup module ${m.id}`); modIds.add(m.id)
  if (!m.steps.some((x) => x.kind === 'learn')) err(`${m.id} has no learn card`)
  for (const st of m.steps) {
    if (st.kind === 'learn') { learns++; continue }
    qs++
    if (ids.has(st.id)) err(`dup id ${st.id}`); ids.add(st.id)
    if (!st.steps.length) err(`${st.id} no walkthrough`)
    if (st.figure && !FIGS.includes(st.figure)) err(`${st.id} unknown figure ${st.figure}`)
    if (st.kind === 'mcq') {
      if (st.options.filter((o) => o.ok).length !== 1) err(`${st.id} needs exactly 1 correct`)
      if (new Set(st.options.map((o) => o.t)).size !== st.options.length) err(`${st.id} duplicate option text`)
      for (const o of st.options) if (!o.ok && !o.why) err(`${st.id} wrong option without why`)
    }
    if (st.kind === 'num') {
      const tol = st.tol ?? 0.01
      for (const t of st.traps ?? []) if (Math.abs(t.v - st.answer) <= tol) err(`${st.id} trap ${t.v} equals answer`)
    }
  }
}
import { SUBJECTS } from '../src/content'
for (const sb of SUBJECTS) { const ms = sb.units.flatMap((u) => u.sections.flatMap((x) => x.modules)); console.log(`${sb.name}: ${sb.units.length} chapters · ${ms.length} modules · ${ms.flatMap((m) => m.steps).filter((x) => x.kind !== 'learn').length} questions`) }
console.log(`${UNITS.length} chapters · ${mods} modules · ${learns} learn cards · ${qs} questions · ${errs} problems`)
process.exit(errs ? 1 : 0)
