import { Fragment, type ReactNode } from 'react'

/**
 * Tiny formatter for lesson text.
 *  **bold**   ==highlight==   a line starting with "$ " becomes a centred formula block.
 *  Blank lines separate paragraphs.
 */
function inline(s: string): ReactNode[] {
  const out: ReactNode[] = []
  const re = /(\*\*[^*\s](?:[^*]*[^*\s])?\*\*|==[^=\s](?:[^=]*[^=\s])?==|`[^`]+`)/g
  let last = 0
  let m: RegExpExecArray | null
  let k = 0
  while ((m = re.exec(s))) {
    if (m.index > last) out.push(s.slice(last, m.index))
    const tok = m[0]
    if (tok.startsWith('`')) out.push(<code key={k++}>{tok.slice(1, -1)}</code>)
    else if (tok.startsWith('**')) out.push(<strong key={k++}>{tok.slice(2, -2)}</strong>)
    else out.push(<mark key={k++}>{tok.slice(2, -2)}</mark>)
    last = m.index + tok.length
  }
  if (last < s.length) out.push(s.slice(last))
  return out
}

export function Rich({ text }: { text: string }) {
  const blocks = text.split(/\n\s*\n/)
  return (
    <div className="rich">
      {blocks.map((b, i) => {
        const lines = b.split('\n')
        if (lines.every((l) => l.startsWith('$ ')))
          return (
            <span className="formula" key={i}>
              {lines.map((l, j) => (
                <Fragment key={j}>
                  {j > 0 && <br />}
                  {inline(l.slice(2))}
                </Fragment>
              ))}
            </span>
          )
        return (
          <p key={i}>
            {lines.map((l, j) => (
              <Fragment key={j}>
                {j > 0 && <br />}
                {inline(l)}
              </Fragment>
            ))}
          </p>
        )
      })}
    </div>
  )
}

export function Inline({ text }: { text: string }) {
  return <>{inline(text)}</>
}
