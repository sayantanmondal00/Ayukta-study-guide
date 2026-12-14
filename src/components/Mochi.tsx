/** Mochi — an original strawberry-milk blob mascot with a star hair clip. */
import type { CSSProperties } from 'react'

export type Mood = 'happy' | 'wow' | 'think' | 'oops' | 'cheer'

export function Mochi({ mood = 'happy', className = 'mochi', style }: { mood?: Mood; className?: string; style?: CSSProperties }) {
  const eyes = {
    happy: (
      <>
        <path d="M70 92q8-9 16 0" />
        <path d="M114 92q8-9 16 0" />
      </>
    ),
    cheer: (
      <>
        <path d="M70 92q8-9 16 0" />
        <path d="M114 92q8-9 16 0" />
      </>
    ),
    wow: (
      <>
        <circle cx="78" cy="90" r="8" fill="#2a1650" stroke="none" />
        <circle cx="122" cy="90" r="8" fill="#2a1650" stroke="none" />
        <circle cx="81" cy="87" r="3" fill="#fff" stroke="none" />
        <circle cx="125" cy="87" r="3" fill="#fff" stroke="none" />
      </>
    ),
    think: (
      <>
        <circle cx="78" cy="92" r="6" fill="#2a1650" stroke="none" />
        <path d="M114 92h16" />
      </>
    ),
    oops: (
      <>
        <path d="M71 86l14 10M85 86l-14 10" />
        <path d="M115 86l14 10M129 86l-14 10" />
      </>
    ),
  }[mood]
  const mouth = {
    happy: <path d="M90 108q10 9 20 0" />,
    cheer: <path d="M88 105q12 18 24 0z" fill="#ff5c9e" />,
    wow: <ellipse cx="100" cy="112" rx="7" ry="9" fill="#ff5c9e" />,
    think: <path d="M92 111q8-4 16 2" />,
    oops: <path d="M90 113q10-8 20 0" />,
  }[mood]
  const arms =
    mood === 'cheer' || mood === 'wow' ? (
      <>
        <path d="M38 108q-18-18-14-40" stroke="#ff8fc4" strokeWidth="14" />
        <path d="M162 108q18-18 14-40" stroke="#ff8fc4" strokeWidth="14" />
      </>
    ) : mood === 'think' ? (
      <>
        <path d="M40 128q-12 8-10 20" stroke="#ff8fc4" strokeWidth="14" />
        <path d="M150 124q4-18 -12-22" stroke="#ff8fc4" strokeWidth="14" />
      </>
    ) : (
      <>
        <path d="M40 128q-14 8-12 22" stroke="#ff8fc4" strokeWidth="14" />
        <path d="M160 128q14 8 12 22" stroke="#ff8fc4" strokeWidth="14" />
      </>
    )
  return (
    <svg className={className} style={style} viewBox="0 0 200 190" role="img" aria-label={`Mochi looks ${mood}`}>
      <ellipse cx="100" cy="178" rx="58" ry="8" fill="#2a1650" opacity=".12" />
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">{arms}</g>
      <path
        d="M100 30c44 0 66 34 66 78 0 40-28 64-66 64s-66-24-66-64c0-44 22-78 66-78z"
        fill="#ffb3d6"
        stroke="#ff7ab8"
        strokeWidth="4"
      />
      <path d="M100 30c-14 0-26 4-34 12 14-2 22 4 34 4s22-6 34-4c-8-8-20-12-34-12z" fill="#fff" opacity=".7" />
      <ellipse cx="100" cy="134" rx="34" ry="24" fill="#fff" opacity=".45" />
      <g fill="none" stroke="#2a1650" strokeWidth="5" strokeLinecap="round">{eyes}</g>
      <ellipse cx="62" cy="108" rx="10" ry="6" fill="#ff6fae" opacity=".55" />
      <ellipse cx="138" cy="108" rx="10" ry="6" fill="#ff6fae" opacity=".55" />
      <g fill="none" stroke="#2a1650" strokeWidth="4.5" strokeLinecap="round">{mouth}</g>
      {/* star clip */}
      <path
        d="M140 34l6 12 13 2-9 9 2 13-12-6-12 6 2-13-9-9 13-2z"
        fill="#ffd93d"
        stroke="#e0a800"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      {mood === 'think' && <circle cx="172" cy="40" r="6" fill="#b49cff" />}
      {(mood === 'cheer' || mood === 'wow') && (
        <g fill="#b49cff">
          <path d="M24 40l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" />
          <path d="M178 96l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" />
        </g>
      )}
    </svg>
  )
}
