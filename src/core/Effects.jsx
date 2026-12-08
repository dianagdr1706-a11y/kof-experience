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
