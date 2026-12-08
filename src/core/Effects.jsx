import { useMemo } from 'react'

function rng(seed) {
  let s = seed
  return () => ((s = (s * 9301 + 49297) % 233280) / 233280)
}

/** Condensation drops overlay. Put inside a position:relative container. */
export function Condensation({ count = 60, seed = 7, slide = true }) {
  const drops = useMemo(() => {
    const r = rng(seed)
    return Array.from({ length: count }).map(() => {
      const s = 4 + r() * 16
      return { l: r() * 100, t: r() * 100, w: s, h: s * (1 + r() * 0.3), slide: slide && r() > 0.82, dur: 7 + r() * 8, d: r() * 8 }
    })
  }, [count, seed, slide])
  return (
    <div className="condensation" aria-hidden="true">
      {drops.map((d, i) => (
        <span
          key={i}
          className={`drop ${d.slide ? 'slide' : ''}`}
          style={{ left: `${d.l}%`, top: `${d.t}%`, width: d.w, height: d.h, '--dur': `${d.dur}s`, '--d': `${d.d}s` }}
        />
      ))}
    </div>
  )
}

/** Rising bubbles overlay. Put inside a position:relative; overflow:hidden container. */
export function Bubbles({ count = 24, seed = 3, maxSize = 22 }) {
  const list = useMemo(() => {
    const r = rng(seed)
    return Array.from({ length: count }).map(() => ({
      l: r() * 100,
      s: 4 + r() * maxSize,
      dur: 5 + r() * 7,
      d: r() * 8,
      sway: (r() - 0.5) * 60,
    }))
  }, [count, seed, maxSize])
  return (
    <div className="condensation" aria-hidden="true">
      {list.map((b, i) => (
        <span key={i} className="bubble" style={{ left: `${b.l}%`, width: b.s, height: b.s, '--dur': `${b.dur}s`, '--d': `${b.d}s`, '--sway': `${b.sway}px` }} />
      ))}
    </div>
  )
}

/** White "ribbon" wave like the Word covers. `flip` puts it on top. */
export function Wave({ color = 'var(--bg)', flip = false, className = '' }) {
  return (
    <svg className={`wave ${className}`} viewBox="0 0 1440 140" preserveAspectRatio="none" aria-hidden="true" style={flip ? { transform: 'scaleY(-1)' } : undefined}>
      <path d="M0,90 C240,10 420,10 720,70 C1020,130 1200,130 1440,50 L1440,140 L0,140 Z" fill={color} />
      <path d="M0,110 C260,40 460,40 720,92 C980,140 1220,140 1440,80" fill="none" stroke={color} strokeOpacity=".45" strokeWidth="6" />
    </svg>
  )
}

const CAP_TEETH = 21
const CAP_PATH = (() => {
  const pts = []
  for (let k = 0; k < CAP_TEETH * 2; k++) {
    const a = (k / (CAP_TEETH * 2)) * Math.PI * 2
    const r = k % 2 ? 44 : 50
    pts.push(`${(50 + r * Math.cos(a)).toFixed(2)},${(50 + r * Math.sin(a)).toFixed(2)}`)
  }
  return `M${pts.join('L')}Z`
})()

/** Crown cap (corcholata) seen from above. */
export function CrownCap({ size = 60, color = 'var(--red)', ring = '#fff', text = 'KOF', className = '', style }) {
  return (
    <svg className={`crown-cap ${className}`} viewBox="0 0 100 100" width={size} height={size} style={style} aria-hidden="true">
      <path d={CAP_PATH} fill={color} stroke="rgba(0,0,0,.18)" strokeWidth="1" />
      <circle cx="50" cy="50" r="37" fill="none" stroke={ring} strokeWidth="3" />
      <circle cx="50" cy="50" r="31" fill="none" stroke={ring} strokeOpacity=".35" strokeWidth="1.2" />
      <ellipse cx="38" cy="34" rx="16" ry="8" fill="#fff" opacity=".22" transform="rotate(-30 38 34)" />
      {text && (
        <text x="50" y="57" textAnchor="middle" fontSize="20" fontWeight="900" fill={ring} letterSpacing="1">
          {text}
        </text>
      )}
    </svg>
  )
}

/** Large white "dynamic ribbon" swoosh, drawn as two flowing bands. */
export function Ribbon({ className = '' }) {
  return (
    <svg className={`ribbon ${className}`} viewBox="0 0 1440 400" preserveAspectRatio="none" aria-hidden="true">
      <path className="ribbon-band" d="M-20,250 C260,120 520,110 760,190 C1000,270 1220,250 1460,150 L1460,200 C1230,300 990,330 740,250 C500,175 270,185 -20,320 Z" fill="#fff" />
      <path className="ribbon-line" d="M-20,350 C300,230 560,230 800,290 C1040,350 1250,330 1460,250" fill="none" stroke="#fff" strokeWidth="5" strokeOpacity=".55" />
    </svg>
  )
}
