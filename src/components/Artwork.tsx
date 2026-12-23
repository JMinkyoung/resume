import { pocameraImages } from '../data/projects'
import { PhoneImage } from './PhoneImage'

export function RacingCar() {
  return (
    <svg viewBox="0 0 96 32" aria-hidden="true" className="car" fill="currentColor">
      <path d="M2 3h14v6H8v8H4L2 3Zm16 8L32 4h8l5 8h7l4-4h6l-2 6 29 6v3H26Z" />
      <path d="M4 23h85l2-4h3v8H4zM44 11q3-10 11-3l-2 2q-5-4-7 2z" />
      <path d="M27 18h22l-4 3H29Z" fill="var(--background)" />
      {[17, 74].map((x) => (
        <g key={x} transform={`translate(${x} 22)`}>
          <circle r="9" stroke="var(--background)" strokeWidth="2" />
          <circle r="3" fill="var(--background)" />
        </g>
      ))}
    </svg>
  )
}

export function Apex() {
  return (
    <svg className="apex" aria-hidden="true" viewBox="0 0 500 640" preserveAspectRatio="none">
      {[0, 23, 46, 69, 92, 115].map((offset) => (
        <path
          key={offset}
          transform={`translate(${offset} 0)`}
          fill="none"
          stroke="currentColor"
          strokeWidth={offset === 115 ? 15 : 4}
          d="M390 -30 75 298Q-15 394 90 490L300 680"
        />
      ))}
      <path
        fill="currentColor"
        d="M535 -20 217 312Q145 391 235 470L458 670H550L361 438Q317 381 365 315L550 75Z"
      />
    </svg>
  )
}

export function Artwork({ id }: { id: string }) {
  if (id === 'pocamera')
    return (
      <div className="art pictures" aria-hidden="true">
        <div className="photo" />
        <PhoneImage {...pocameraImages[0]} />
      </div>
    )
  return (
    <svg
      viewBox="0 0 400 320"
      className={`art ${id}`}
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      {id === 'content' && (
        <>
          {Array.from({ length: 33 }, (_, i) => (
            <path key={i} d={`M${40 + i * 10} 65v${i % 4 ? 6 : 15}`} />
          ))}
          <path d="M40 104h125v38H40zM175 104h185v38H175zM40 154h78v38H40zM129 154h158v38H129z" />
          <path fill="currentColor" d="M40 204h238v38H40z" />
          <g className="playhead" stroke="var(--accent)" fill="var(--accent)">
            <path d="M200 45v230M191 42h18v13l-9 9-9-9z" />
          </g>
        </>
      )}
      {id === 'learning' && (
        <>
          <path d="M45 67H90C178 67 140 160 220 160H335M45 253H90C178 253 140 160 220 160" />
          <circle cx="45" cy="67" r="20" fill="var(--paper)" />
          <circle cx="45" cy="253" r="20" fill="var(--paper)" />
          <g fill="var(--accent)" stroke="none">
            <circle className="record upper" r="10" />
            <circle className="record lower" r="10" />
            <circle cx="326" cy="160" r="42" />
          </g>
          <path stroke="white" strokeWidth="5" d="m307 160 13 13 25-28" />
        </>
      )}
      {id === 'backoffice' && (
        <>
          {Array.from({ length: 5 }, (_, i) => (
            <g key={i} transform={`translate(0 ${40 + i * 60})`}>
              <rect x="32" y="-20" width="64" height="40" rx="5" />
              <path d="M32 -8h64" />
              <path className="connections" d={`M96 0 H154 L230 ${120 - i * 60} H280`} />
            </g>
          ))}
          <path d="M255 144v-28a43 43 0 0 1 86 0v28" strokeWidth="9" />
          <rect x="230" y="132" width="136" height="104" rx="10" fill="var(--accent)" stroke="none" />
          <path d="m268 183 21 21 40-43" stroke="white" strokeWidth="7" />
        </>
      )}
      {id === 'teacher' && (
        <>
          <path className="connections" d="M200 88v72H70v68M200 160h130v68M200 160v68" />
          <rect x="159" y="18" width="82" height="74" rx="8" fill="currentColor" />
          {[70, 200, 330].map((x) => (
            <circle key={x} cx={x} cy="246" r="40" fill="var(--paper)" />
          ))}
          <path d="M70 232v28m-14-14h28M187 246h26m105 0h24" stroke="var(--accent)" strokeWidth="5" />
        </>
      )}
    </svg>
  )
}
