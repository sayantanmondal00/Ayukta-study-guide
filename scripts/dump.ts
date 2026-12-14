import { UNITS } from '../src/content'
const out: Record<string, string> = {}
const strip = (s: string) => s.replace(/\*\*|==/g, '')
for (const u of UNITS) for (const s of u.sections) for (const m of s.modules) for (const st of m.steps) {
  if (st.kind === 'learn') continue
  out[strip(st.prompt)] = st.kind === 'mcq' ? strip(st.options.find((o) => o.ok)!.t) : st.kind === 'tf' ? (st.answer ? 'True' : 'False') : String(st.answer)
}
console.log(JSON.stringify(out))
