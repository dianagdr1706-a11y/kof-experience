import { useState } from 'react'
import { useInView } from '../../core/ui.jsx'
import { playBlip, playClink } from '../../core/sound.js'
import Envase from './Envase.jsx'
import { PORTAFOLIO, MEZCLA, PRINCIPIOS, PRIORIDADES, GAUGES } from './data.js'

const LIQ = { Colas: 'var(--cola)', 'Refrescos de sabor': '#f6a21a', 'No carbonatadas': '#f4c04a', Aguas: 'rgba(120,190,240,.55)' }

/** Tabla 2.8 como anaquel/refrigerador de botellas y latas para explorar. */
export function Anaquel() {
  const [cat, setCat] = useState(0)
  const [sel, setSel] = useState(null)
  const c = PORTAFOLIO[cat]
  return (
    <div className="c2-shelf wide">
      <div className="c2-shelf-tabs" role="tablist" aria-label="Categorías del portafolio">
        {PORTAFOLIO.map((p, k) => (
          <button key={p.cat} role="tab" aria-selected={k === cat} className={k === cat ? 'on' : ''} onClick={() => (setCat(k), setSel(null), playBlip(1 + k * 0.1))}>
            {p.cat}
            <small>{p.marcas.length}</small>
          </button>
        ))}
      </div>
      <div className="c2-cooler">
        <div className="c2-cooler-head">
          <span>Coca-Cola FEMSA</span>
          <small>{c.desc}</small>
        </div>
        <ul className="c2-cooler-shelf" key={cat}>
          {c.marcas.map(([n, shape, color], k) => (
            <li key={n} style={{ '--i': k }}>
              <button className={sel === n ? 'on' : ''} onClick={() => (setSel(sel === n ? null : n), playClink())} aria-pressed={sel === n} aria-label={n}>
                <Envase shape={shape} color={color} liquid={LIQ[c.cat]} fill={shape === 'jug' ? 0.82 : 0.8} />
                <span>{n}</span>
              </button>
            </li>
          ))}
        </ul>
        <div className="c2-cooler-glass" aria-hidden="true" />
      </div>
      <p className="c2-shelf-sel" aria-live="polite">
        {sel ? (
          <>
            <b>{sel}</b> · {c.cat}. {c.desc}
          </>
        ) : (
          'Toca un envase para sacarlo del refrigerador.'
        )}
      </p>
      <p className="doc-source">Ilustración: formas y colores de los envases son decorativos; la lista de marcas es la Tabla 2.8. Fuente: Coca-Cola FEMSA (2026a), Item 4.</p>
    </div>
  )
}

/** Mezcla de volumen 2025 y datos de presentación. */
export function Mezcla() {
  const [ref, inView] = useInView({ threshold: 0.3 })
  const bottles = [
    { v: 60.3, t: 'del volumen es Coca-Cola (con y sin azúcar)', s: '60.7% en 2024 · 60.2% en 2023', shape: 'contour', c: 'var(--red)', liq: 'var(--cola)' },
    { v: 70.5, t: 'del volumen de refrescos es multiserve', s: 'presentaciones familiares', shape: 'pet', c: 'var(--navy)', liq: 'var(--cola)' },
    { v: 26.8, t: 'del volumen de refrescos es retornable', s: 'el sitio reporta 31% del volumen total; usamos el 20-F', shape: 'contour', c: 'var(--ok)', liq: 'rgba(60,170,110,.75)' },
  ]
  return (
    <div className="c2-mezcla wide" ref={ref}>
      <div className="c2-mezcla-bar" role="img" aria-label="Mezcla de volumen 2025: 74.7% refrescos, 17.0% aguas, 8.3% no carbonatadas">
        {MEZCLA.map((m, k) => (
          <span key={m.n} style={{ width: inView ? `${m.v}%` : '0%', background: m.c, transitionDelay: `${k * 0.15}s` }}>
            <b>{m.v.toFixed(1)}%</b>
            <small>{m.n}</small>
          </span>
        ))}
      </div>
      <div className="c2-mezcla-bottles">
        {bottles.map((b) => (
          <div key={b.t} className="c2-mezcla-b">
            <Envase shape={b.shape} color={b.c} liquid={b.liq} fill={inView ? b.v / 100 : 0} className="c2-fillable" />
            <div>
              <b>{b.v}%</b>
              <p>{b.t}</p>
              <small>{b.s}</small>
            </div>
          </div>
        ))}
      </div>
      <div className="c2-formatos">
        <div>
          <Envase shape="can" color="var(--red)" fill={0.85} className="c2-f-sm" />
          <b>192 ml</b>
        </div>
        <span className="c2-formatos-line">
          <i>de la presentación más pequeña al garrafón</i>
        </span>
        <div>
          <Envase shape="jug" liquid="rgba(120,190,240,.6)" fill={0.85} className="c2-f-lg" />
          <b>20 litros</b>
        </div>
      </div>
    </div>
  )
}

/** Tabla 2.10: los diez principios como corcholatas agrupadas en tres preguntas. */
export function Principios() {
  const [g, setG] = useState(0)
  const start = PRINCIPIOS.map((_, k) => PRINCIPIOS.slice(0, k).reduce((a, p) => a + p.p.length, 0))
  return (
    <div className="c2-princ wide">
      {PRINCIPIOS.map((p, k) => (
        <div key={p.q} className={`c2-princ-group ${g === k ? 'on' : ''}`}>
          <button className="c2-princ-q" onClick={() => (setG(k), playBlip(1 + k * 0.12))} aria-expanded={g === k}>
            {p.q}
          </button>
          <ul className="c2-caps">
            {p.p.map((t, j) => (
              <li key={t}>
                <span className="c2-cap" aria-hidden="true">
                  {start[k] + j + 1}
                </span>
                <span>{t}</span>
              </li>
            ))}
          </ul>
          <div className="c2-princ-ev">
            <b>Evidencia en hechos o cifras</b>
            <p>{p.ev}</p>
          </div>
        </div>
      ))}
    </div>
  )
}

/** Tabla 2.11 en dos bloques: crecimiento y habilitadoras. */
export function Prioridades() {
  const [sel, setSel] = useState(0)
  return (
    <div className="c2-prio wide">
      {['crecimiento', 'habilitadora'].map((grp) => (
        <div key={grp} className={`c2-prio-col ${grp}`}>
          <h4>{grp === 'crecimiento' ? 'Crecimiento (1 a 3)' : 'Habilitadoras (4 a 6)'}</h4>
          {PRIORIDADES.map((p, k) =>
            p.g !== grp ? null : (
              <button key={p.t} className={sel === k ? 'on' : ''} onClick={() => (setSel(k), playBlip(1 + k * 0.08))} aria-expanded={sel === k}>
                <span className="c2-prio-n">{k + 1}</span>
                <span className="c2-prio-t">{p.t}</span>
                <span className="c2-prio-ev">{p.ev}</span>
              </button>
            ),
          )}
        </div>
      ))}
    </div>
  )
}

/** Tabla 2.12: avance contra meta como botellas que se llenan. */
export function Medidores() {
  const [ref, inView] = useInView({ threshold: 0.3 })
  return (
    <div className="c2-gauges wide" ref={ref}>
      {GAUGES.map((g) => {
        const k = Math.min(1, g.res / g.meta)
        return (
          <div key={g.t} className={`c2-gauge ${g.res >= g.meta ? 'met' : ''}`}>
            <div className="c2-gauge-b">
              <Envase shape="pet" color="var(--ok)" liquid="rgba(60,170,110,.8)" fill={inView ? k : 0} className="c2-fillable" />
            </div>
            <b>{g.res}</b>
            <span className="c2-gauge-u">{g.unit}</span>
            <h5>{g.t}</h5>
            <small>{g.note}</small>
          </div>
        )
      })}
    </div>
  )
}
