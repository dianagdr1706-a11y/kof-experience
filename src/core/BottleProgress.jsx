import { useEffect, useState } from 'react'
import Bottle from './Bottle.jsx'
import { useScrollProgress } from './scroll.js'
import { playFizz } from './sound.js'
import { CHAPTERS } from '../chapters/index.js'

/** Fixed bottle that fills with cola while scrolling; pops its cap with sparks at 100%. */
export default function BottleProgress() {
  const p = useScrollProgress()
  const full = p > 0.985
  const [popped, setPopped] = useState(false)
  const [ticks, setTicks] = useState([])

  useEffect(() => {
    if (full && !popped) {
      setPopped(true)
      playFizz()
    } else if (!full && popped && p < 0.9) setPopped(false)
  }, [full, popped, p])

  useEffect(() => {
    const compute = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      if (max <= 0) return
      setTicks(
        CHAPTERS.map((c) => {
          const el = document.getElementById(c.meta.id)
          return el ? { id: c.meta.id, label: c.meta.short || c.meta.title, at: Math.min(1, (el.getBoundingClientRect().top + window.scrollY) / max) } : null
        }).filter(Boolean),
      )
    }
    compute()
    const ro = new ResizeObserver(compute)
    ro.observe(document.body)
    return () => ro.disconnect()
  }, [])

  return (
    <div className={`bottle-progress ${popped ? 'popped' : ''}`} aria-label={`Progreso de lectura ${Math.round(p * 100)}%`} role="progressbar" aria-valuenow={Math.round(p * 100)} aria-valuemin={0} aria-valuemax={100}>
      <div className="bp-bottle">
        <Bottle level={p} capOff={popped} stroke="var(--red)" glass="rgba(255,255,255,.35)" strokeWidth={4} />
        <div className="bp-ticks" aria-hidden="true">
          {ticks.map((t) => (
            <span key={t.id} className={p >= t.at - 0.002 ? 'passed' : ''} style={{ bottom: `${6 + t.at * 82}%` }} title={t.label} />
          ))}
        </div>
        {popped && (
          <div className="bp-sparks" aria-hidden="true">
            {Array.from({ length: 12 }).map((_, i) => (
              <i key={i} style={{ '--a': `${i * 30}deg` }} />
            ))}
          </div>
        )}
      </div>
      <div className="bp-pct">{Math.round(p * 100)}%</div>
    </div>
  )
}
