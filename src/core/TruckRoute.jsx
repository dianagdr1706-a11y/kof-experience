import { useEffect, useState } from 'react'
import { useScrollProgress, scrollToId } from './scroll.js'
import { CHAPTERS } from '../chapters/index.js'
import { playBlip } from './sound.js'

export function Truck({ wheelTurn = 0, className = '', label = 'RUTA KOF' }) {
  return (
    <svg viewBox="0 0 140 64" className={className} aria-hidden="true">
      <rect x="2" y="6" width="88" height="42" rx="5" fill="var(--red)" stroke="#fff" strokeWidth="2" />
      <path d="M4,36 C30,22 52,44 88,26 L88,34 C54,52 30,30 4,44 Z" fill="#fff" />
      <text x="46" y="24" textAnchor="middle" fontSize="11" fontWeight="900" fill="#fff" fontFamily="var(--font)" letterSpacing="1">
        {label}
      </text>
      <path d="M92,18 H116 L132,34 V48 H92 Z" fill="var(--red-deep)" stroke="#fff" strokeWidth="2" />
      <path d="M97,22 H114 L124,33 H97 Z" fill="#cfe7ff" opacity=".9" />
      <rect x="128" y="40" width="8" height="5" rx="1" fill="#ffd34d" />
      <rect x="0" y="46" width="136" height="5" rx="2" fill="#222" />
      {[22, 66, 112].map((cx) => (
        <g key={cx} transform={`translate(${cx} 52) rotate(${wheelTurn})`}>
          <circle r="9" fill="#1a1a1a" />
          <circle r="4" fill="#ddd" />
          <rect x="-1" y="-8" width="2" height="5" fill="#ddd" />
        </g>
      ))}
    </svg>
  )
}

/** Top road: a delivery truck drives through the chapter "stops". */
export default function TruckRoute({ onOpenIndex }) {
  const p = useScrollProgress()
  const [bounds, setBounds] = useState([])
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const compute = () =>
      setBounds(
        CHAPTERS.map((c) => {
          const el = document.getElementById(c.meta.id)
          return el ? el.getBoundingClientRect().top + window.scrollY : 0
        }),
      )
    compute()
    const ro = new ResizeObserver(compute)
    ro.observe(document.body)
    return () => ro.disconnect()
  }, [])

  // Position of truck between stops (stops evenly spaced along the road)
  const y = typeof window !== 'undefined' ? window.scrollY + window.innerHeight * 0.35 : 0
  let idx = 0
  for (let i = 0; i < bounds.length; i++) if (y >= bounds[i]) idx = i
  const next = bounds[idx + 1] ?? document.documentElement.scrollHeight
  const f = Math.max(0, Math.min(1, (y - bounds[idx]) / Math.max(1, next - bounds[idx])))
  const n = CHAPTERS.length
  const pos = n > 1 ? (idx + (idx < n - 1 ? f : 0)) / (n - 1) : 0

  useEffect(() => {
    if (idx !== current) {
      setCurrent(idx)
      playBlip(1 + idx * 0.05)
    }
  }, [idx, current])

  const meta = CHAPTERS[idx]?.meta
  return (
    <nav className="truck-route" aria-label="Capítulos del documento">
      <div className="route-current">
        <span className="route-stop-num">{String(meta?.stop ?? 0).padStart(2, '0')}</span>
        <span className="route-stop-name">
          <b>{meta?.short}</b>
          <small>{meta?.title !== meta?.short ? meta?.title : meta?.kicker}</small>
        </span>
      </div>
      <div className="road">
        <div className="road-line" />
        <ol className="road-stops">
          {CHAPTERS.map((c, i) => (
            <li key={c.meta.id} style={{ left: `${(i / (n - 1)) * 100}%` }} className={`${i < idx ? 'passed' : ''} ${i === idx ? 'active' : ''}`}>
              <button onClick={() => scrollToId(c.meta.id, { offset: 0 })} aria-label={`Ir a ${c.meta.title}`}>
                <span className="stop-sign">{c.meta.roman || c.meta.stop}</span>
                <span className="stop-label">{c.meta.short}</span>
              </button>
            </li>
          ))}
        </ol>
        <div className="road-truck" style={{ left: `${pos * 100}%` }}>
          <Truck wheelTurn={p * 6000} />
          <span className="exhaust" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
        </div>
      </div>
      <button className="route-menu" onClick={onOpenIndex} aria-label="Abrir índice del documento">
        <span />
        <span />
        <span />
      </button>
    </nav>
  )
}
