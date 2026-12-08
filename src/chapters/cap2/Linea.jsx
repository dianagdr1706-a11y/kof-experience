import { useEffect, useRef, useState } from 'react'
import { playBlip } from '../../core/sound.js'
import { prefersReducedMotion } from '../../core/scroll.js'
import Envase from './Envase.jsx'
import { HITOS, KINDS, DIRECTORES } from './data.js'

/** 2.1 Línea de embotellado: timeline 1890 → 2026 you drag/scroll through. */
export function LineaEmbotellado() {
  const [i, setI] = useState(0)
  const [kind, setKind] = useState(null)
  const track = useRef(null)
  const drag = useRef(null)
  const raf = useRef(0)

  const center = (k, smooth = true) => {
    const el = track.current?.children[k]
    if (!el) return
    track.current.scrollTo({ left: el.offsetLeft - track.current.clientWidth / 2 + el.clientWidth / 2, behavior: smooth && !prefersReducedMotion() ? 'smooth' : 'auto' })
  }
  const go = (k) => {
    const n = Math.max(0, Math.min(HITOS.length - 1, k))
    setI(n)
    center(n)
    playBlip(0.8 + n * 0.03)
  }
  const fits = (k) => !kind || HITOS[k].kind === kind
  const nextFrom = (from, dir) => {
    for (let k = from + dir; k >= 0 && k < HITOS.length; k += dir) if (fits(k)) return k
    return -1
  }
  const step = (dir, n = 1) => {
    let k = i
    for (let m = 0; m < n; m++) {
      const next = nextFrom(k, dir)
      if (next < 0) break
      k = next
    }
    if (k !== i) go(k)
  }
  const nearest = (v) => {
    if (fits(v)) return v
    const a = nextFrom(v, -1)
    const b = nextFrom(v, 1)
    if (a < 0) return b
    if (b < 0) return a
    return v - a <= b - v ? a : b
  }
  const pickKind = (k) => {
    const next = kind === k ? null : k
    setKind(next)
    if (next && HITOS[i].kind !== next) go(HITOS.findIndex((x) => x.kind === next))
  }

  const onScroll = () => {
    cancelAnimationFrame(raf.current)
    raf.current = requestAnimationFrame(() => {
      const t = track.current
      if (!t) return
      const mid = t.scrollLeft + t.clientWidth / 2
      let best = 0
      let dist = Infinity
      ;[...t.children].forEach((el, k) => {
        const dd = Math.abs(el.offsetLeft + el.clientWidth / 2 - mid)
        if (dd < dist) {
          dist = dd
          best = k
        }
      })
      setI(best)
    })
  }
  useEffect(() => () => cancelAnimationFrame(raf.current), [])

  const down = (e) => {
    if (e.pointerType === 'touch') return
    drag.current = { x: e.clientX, left: track.current.scrollLeft, moved: false, id: e.pointerId }
  }
  const move = (e) => {
    const d = drag.current
    if (!d) return
    const dx = e.clientX - d.x
    if (!d.moved && Math.abs(dx) > 6) {
      d.moved = true
      track.current.setPointerCapture(d.id)
      track.current.classList.add('is-dragging')
    }
    if (d.moved) track.current.scrollLeft = d.left - dx
  }
  const up = () => {
    if (drag.current?.moved) {
      track.current.classList.remove('is-dragging')
      center(i)
    }
    drag.current = null
  }

  const h = HITOS[i]
  return (
    <div className="c2-linea wide">
      <div className="c2-linea-legend" role="group" aria-label="Filtrar por tipo de hito">
        {Object.entries(KINDS).map(([k, v]) => (
          <button key={k} className={kind === k ? 'on' : ''} style={{ '--k': v.color }} onClick={() => pickKind(k)} aria-pressed={kind === k}>
            <i /> {v.label}
          </button>
        ))}
      </div>
      <div className="c2-linea-stage">
        <div className="c2-filler" aria-hidden="true">
          <span className="c2-filler-head" />
          <span className="c2-filler-nozzle" key={i} />
        </div>
        <ol
          className="c2-linea-track"
          ref={track}
          onScroll={onScroll}
          onPointerDown={down}
          onPointerMove={move}
          onPointerUp={up}
          onPointerCancel={up}
          tabIndex={0}
          aria-label="Línea de tiempo: arrastra o desplaza"
          onKeyDown={(e) => {
            if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
            e.preventDefault()
            e.stopPropagation()
            step(e.key === 'ArrowRight' ? 1 : -1)
          }}
        >
          {HITOS.map((x, k) => (
            <li key={x.y} className={`${k === i ? 'active' : ''} ${k < i ? 'done' : ''} ${kind && x.kind !== kind ? 'dim' : ''} ${x.big ? 'big' : ''}`}>
              <button onClick={() => go(k)} aria-label={`${x.y}: ${x.hito}`} aria-current={k === i}>
                <Envase shape={x.big ? 'contour' : 'pet'} color={KINDS[x.kind].color} fill={k <= i ? 0.86 : 0.04} />
                <span className="c2-linea-year">{x.y}</span>
              </button>
            </li>
          ))}
        </ol>
        <div className="c2-belt" aria-hidden="true" />
      </div>
      <div className="c2-linea-ctrl">
        <button className="c2-round" onClick={() => step(-1)} disabled={nextFrom(i, -1) < 0} aria-label="Hito anterior">
          ‹
        </button>
        <input type="range" min={0} max={HITOS.length - 1} value={i} onChange={(e) => go(nearest(+e.target.value))} onKeyDown={(e) => {
            if (e.key === ' ') {
              e.preventDefault()
              e.stopPropagation()
              return
            }
            const dir = { ArrowRight: 1, ArrowUp: 1, PageUp: 1, ArrowLeft: -1, ArrowDown: -1, PageDown: -1 }[e.key]
            if (!dir) return
            e.preventDefault()
            e.stopPropagation()
            step(dir, e.key.startsWith('Page') ? 3 : 1)
          }}
          aria-label="Año"
        />
        <button className="c2-round" onClick={() => step(1)} disabled={nextFrom(i, 1) < 0} aria-label="Hito siguiente">
          ›
        </button>
      </div>
      <div className="c2-linea-card" key={h.y} aria-live="polite">
        <div className="c2-linea-big">{h.y}</div>
        <div>
          <span className="pill" style={{ background: KINDS[h.kind].color, color: '#fff', borderColor: 'transparent' }}>
            {KINDS[h.kind].label}
          </span>
          <p className="c2-linea-hito">{h.hito}</p>
          <p className="c2-linea-rel">
            <b>Relevancia estratégica:</b> {h.rel}
          </p>
        </div>
        <div className="c2-linea-count">
          {String(i + 1).padStart(2, '0')}
          <small>/{HITOS.length}</small>
        </div>
      </div>
    </div>
  )
}

/** Tabla 2.2 como barra de tiempo 1993 → hoy. */
export function Directores() {
  const [sel, setSel] = useState(DIRECTORES.length - 1)
  const a = 1993
  const b = 2026
  const d = DIRECTORES[sel]
  return (
    <div className="c2-dir">
      <div className="c2-dir-bar" role="tablist" aria-label="Directores generales">
        {DIRECTORES.map((x, k) => (
          <button
            key={x.n}
            role="tab"
            aria-selected={k === sel}
            className={k === sel ? 'on' : ''}
            style={{ left: `${((x.from - a) / (b - a)) * 100}%`, width: `${((x.to - x.from) / (b - a)) * 100}%` }}
            onClick={() => (setSel(k), playBlip(1 + k * 0.1))}
          >
            <span>{x.short}</span>
          </button>
        ))}
      </div>
      <div className="c2-dir-axis" aria-hidden="true">
        {[1993, 2000, 2014, 2023, 2026].map((y) => (
          <span key={y} style={{ left: `${((y - a) / (b - a)) * 100}%` }}>
            {y === 2026 ? 'hoy' : y}
          </span>
        ))}
      </div>
      <div className="c2-dir-card" key={d.n}>
        <b>{d.per}</b>
        <h4>{d.n}</h4>
        <p>{d.perfil}</p>
      </div>
    </div>
  )
}
