import { useId } from 'react'

const SHAPES = {
  contour: 'M24 6h12v14c0 6 8 10 8 22 0 10-5 14-5 22s7 12 7 26v44c0 6-4 8-8 8H22c-4 0-8-2-8-8V90c0-14 7-18 7-26s-5-12-5-22c0-12 8-16 8-22z',
  pet: 'M25 6h10v12c0 4 11 8 11 22v96c0 5-3 8-8 8H22c-5 0-8-3-8-8V40c0-14 11-18 11-22z',
  can: 'M14 30c0-4 4-6 8-6h16c4 0 8 2 8 6v108c0 4-4 6-8 6H22c-4 0-8-2-8-6z',
  tall: 'M23 4h14v10l6 6v118c0 5-3 6-7 6H24c-4 0-7-1-7-6V20l6-6z',
  jug: 'M24 20h12v10c14 2 20 10 20 24v80c0 6-4 10-10 10H14c-6 0-10-4-10-10V54c0-14 6-22 20-24z',
  box: 'M14 30l8-16h16l8 16v108c0 3-2 6-6 6H20c-4 0-6-3-6-6z',
}
const CAP_Y = { contour: 2, pet: 2, can: 22, tall: 0, jug: 15, box: 10 }

/** Illustrated bottle / can / carton. fill: 0..1 liquid level; color: label band colour. */
export default function Envase({ shape = 'pet', color = 'var(--red)', liquid = 'var(--cola)', fill = 0.78, label, className = '', title }) {
  const id = useId().replace(/:/g, '')
  const d = SHAPES[shape] || SHAPES.pet
  const top = 150 - 146 * fill
  return (
    <svg className={`c2-envase c2-envase-${shape} ${className}`} viewBox="0 0 60 150" role={title ? 'img' : undefined} aria-label={title} aria-hidden={title ? undefined : true}>
      <defs>
        <clipPath id={`c2e-${id}`}>
          <path d={d} />
        </clipPath>
        <linearGradient id={`c2g-${id}`} x1="0" x2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".55" />
          <stop offset=".35" stopColor="#fff" stopOpacity="0" />
          <stop offset=".8" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity=".25" />
        </linearGradient>
      </defs>
      <g clipPath={`url(#c2e-${id})`}>
        <rect className="c2-envase-glass" x="0" y="0" width="60" height="150" />
        <rect className="c2-envase-liquid" x="0" y="0" width="60" height="150" style={{ fill: liquid, transform: `translateY(${top}px)` }} />
        {shape !== 'jug' && <rect x="0" y="84" width="60" height="30" style={{ fill: color }} />}
        {shape !== 'jug' && <path d="M0 104c14-10 30 6 60-6v4c-30 12-46-4-60 6z" fill="#fff" opacity=".9" />}
        {shape === 'can' && <rect x="0" y="24" width="60" height="5" fill="#fff" opacity=".6" />}
        <rect x="0" y="0" width="60" height="150" fill={`url(#c2g-${id})`} />
      </g>
      <path d={d} className="c2-envase-outline" />
      {(shape === 'contour' || shape === 'pet' || shape === 'tall') && <rect x="22" y={CAP_Y[shape]} width="16" height="7" rx="2" style={{ fill: color }} />}
      {shape === 'jug' && <rect x="22" y={CAP_Y.jug} width="16" height="8" rx="2" fill="var(--navy-soft)" />}
      {shape === 'box' && <path d="M36 14 L42 0" stroke="var(--muted)" strokeWidth="3" strokeLinecap="round" />}
      {label && (
        <text x="30" y="100" textAnchor="middle" className="c2-envase-text">
          {label}
        </text>
      )}
    </svg>
  )
}
