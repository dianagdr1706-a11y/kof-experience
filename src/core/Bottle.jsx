import { useId } from 'react'

/** Contour-style bottle outline, viewBox 0 0 100 300. Shared by progress bar, cover and scenario bottles. */
export const BOTTLE_PATH =
  'M39,22 L61,22 C61,42 63,56 71,76 C79,96 81,116 75,140 C71,155 71,166 77,186 C83,206 83,230 77,250 C75,258 79,270 79,282 C79,292 73,297 65,297 L35,297 C27,297 21,292 21,282 C21,270 25,258 23,250 C17,230 17,206 23,186 C29,166 29,155 25,140 C19,116 21,96 29,76 C37,56 39,42 39,22 Z'

export const BOTTLE_TOP = 22
export const BOTTLE_BOTTOM = 297

/**
 * Bottle filled with cola.
 * @param {number} level 0..1 fill level
 * @param {boolean} showCap draw the bottle cap
 * @param {boolean} capOff animate the cap away
 * @param {boolean} bubbles show rising bubbles inside the liquid
 * @param {string} liquid liquid color
 */
export default function Bottle({
  level = 0,
  showCap = true,
  capOff = false,
  bubbles = true,
  liquid = 'var(--cola)',
  glass = 'rgba(255,255,255,0.18)',
  stroke = 'rgba(255,255,255,0.95)',
  strokeWidth = 2.5,
  label,
  className,
  style,
  title,
}) {
  const id = useId().replace(/:/g, '')
  const lv = Math.max(0, Math.min(1, level))
  const y = BOTTLE_BOTTOM - lv * (BOTTLE_BOTTOM - BOTTLE_TOP + 6)
  return (
    <svg viewBox="-6 -14 112 316" className={className} style={style} role={title ? 'img' : undefined} aria-label={title} aria-hidden={title ? undefined : true}>
      <defs>
        <clipPath id={`clip-${id}`}>
          <path d={BOTTLE_PATH} />
        </clipPath>
        <linearGradient id={`liq-${id}`} x1="0" x2="1">
          <stop offset="0" stopColor={liquid} stopOpacity="0.95" />
          <stop offset="0.45" stopColor="var(--caramel)" stopOpacity="0.95" />
          <stop offset="1" stopColor={liquid} stopOpacity="1" />
        </linearGradient>
        <linearGradient id={`shine-${id}`} x1="0" x2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.25" stopColor="#fff" stopOpacity="0.55" />
          <stop offset="0.4" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={BOTTLE_PATH} fill={glass} />
      <g clipPath={`url(#clip-${id})`}>
        <g style={{ transform: `translateY(${y}px)`, transition: 'transform .35s var(--ease)' }}>
          <path className="liquid-wave" d="M-100,6 Q-75,-2 -50,6 T0,6 T50,6 T100,6 T150,6 T200,6 V400 H-100 Z" fill={`url(#liq-${id})`} />
          <rect x="-10" y="5" width="120" height="3" fill="#c98a5a" opacity=".55" />
        </g>
        {bubbles && lv > 0.02 &&
          Array.from({ length: 9 }).map((_, i) => (
            <circle
              key={i}
              className="in-bubble"
              cx={30 + ((i * 37) % 42)}
              cy={BOTTLE_BOTTOM - 4}
              r={1.2 + (i % 3) * 0.8}
              style={{ '--d': `${(i * 0.53) % 3}s`, '--h': `${(BOTTLE_BOTTOM - y) * -1}px` }}
            />
          ))}
        <rect x="0" y="0" width="100" height="300" fill={`url(#shine-${id})`} />
      </g>
      <path d={BOTTLE_PATH} fill="none" stroke={stroke} strokeWidth={strokeWidth} strokeLinejoin="round" />
      {label && (
        <g>
          <rect x="21" y="195" width="58" height="26" fill="var(--red)" clipPath={`url(#clip-${id})`} />
          <text x="50" y="213" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="800" fontFamily="var(--font)">
            {label}
          </text>
        </g>
      )}
      {showCap && (
        <g className={`bottle-cap ${capOff ? 'off' : ''}`}>
          <rect x="34" y="6" width="32" height="16" rx="3" fill="var(--red)" stroke="#fff" strokeWidth="1.5" />
          {Array.from({ length: 7 }).map((_, i) => (
            <line key={i} x1={37 + i * 4.3} x2={37 + i * 4.3} y1="8" y2="20" stroke="#fff" strokeOpacity=".55" strokeWidth="1" />
          ))}
        </g>
      )}
    </svg>
  )
}
