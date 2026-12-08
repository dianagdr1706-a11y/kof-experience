import { useState } from 'react'
import { playBlip } from '../../core/sound.js'
import { scrollToId } from '../../core/scroll.js'
import { DAVID_FASES, DAVID_FORM, DAVID_ETAPAS, RAZONES, CAP_DAVID } from './data.js'

/** Figura 2.8 interactiva: tres fases que se retroalimentan. */
export function CicloDavid() {
  const [f, setF] = useState(0)
  const pos = [
    { x: 50, y: 8 },
    { x: 82, y: 80 },
    { x: 18, y: 80 },
  ]
  const fase = DAVID_FASES[f]
  return (
    <div className="c2-ciclo wide">
      <div className="c2-ciclo-ring">
        <svg viewBox="0 0 100 100" aria-hidden="true">
          <defs>
            <marker id="c2-arrow" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="3" markerHeight="3" orient="auto-start-reverse">
              <path d="M0 0L10 5L0 10z" className="c2-ciclo-arrowhead" />
            </marker>
          </defs>
          <circle cx="50" cy="56" r="34" className="c2-ciclo-track" />
          <path d="M66 26 A34 34 0 0 1 84 66" className="c2-ciclo-arc" markerEnd="url(#c2-arrow)" />
          <path d="M72 84 A34 34 0 0 1 28 84" className="c2-ciclo-arc" markerEnd="url(#c2-arrow)" />
          <path d="M16 66 A34 34 0 0 1 34 26" className="c2-ciclo-arc" markerEnd="url(#c2-arrow)" />
        </svg>
        <div className="c2-ciclo-core">
          <b>Retroalimentación</b>
          <small>las tres fases se alimentan entre sí</small>
        </div>
        {DAVID_FASES.map((x, k) => (
          <button key={x.t} className={`c2-ciclo-node ${f === k ? 'on' : ''}`} style={{ left: `${pos[k].x}%`, top: `${pos[k].y}%` }} onClick={() => (setF(k), playBlip(1 + k * 0.15))} aria-pressed={f === k}>
            <span>{k + 1}</span>
            {x.t}
          </button>
        ))}
      </div>
      <div className="c2-ciclo-card" key={f}>
        <span className="eyebrow">
          Fase {f + 1} · {fase.cap}
        </span>
        <h4>{fase.t}</h4>
        <p>{fase.d}</p>
        {f === 0 && (
          <ol className="c2-ciclo-steps">
            {DAVID_FORM.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
        )}
      </div>
    </div>
  )
}

/** Etapas de la formulación como una línea de llenado: insumos → ajuste → decisión. */
export function EtapasDavid() {
  const [e, setE] = useState(0)
  return (
    <div className="c2-etapas wide">
      <ol className="c2-etapas-row">
        {DAVID_ETAPAS.map((x, k) => (
          <li key={x.t} className={e === k ? 'on' : ''}>
            <button onClick={() => (setE(k), playBlip(1 + k * 0.12))} aria-pressed={e === k}>
              <span className="c2-etapas-n">{k + 1}</span>
              <b>{x.t.replace(/^Etapa \d\. /, '')}</b>
              <small>{x.tools}</small>
            </button>
          </li>
        ))}
      </ol>
      <div className="c2-etapas-card" key={e}>
        <p>{DAVID_ETAPAS[e].d}</p>
        <button className="btn ghost" onClick={() => scrollToId(DAVID_ETAPAS[e].cap)}>
          Ver la aplicación en el {DAVID_ETAPAS[e].capL} →
        </button>
      </div>
    </div>
  )
}

/** Cinco razones como acordeón. */
export function Razones() {
  const [o, setO] = useState(0)
  return (
    <div className="c2-razones">
      {RAZONES.map((r, k) => (
        <div key={r.t} className={`c2-razon ${o === k ? 'open' : ''}`}>
          <button onClick={() => (setO(o === k ? -1 : k), playBlip(1 + k * 0.1))} aria-expanded={o === k}>
            <span className="c2-razon-n">{k + 1}</span>
            <span>{r.t}</span>
            <span className="c2-razon-pm" aria-hidden="true">
              {o === k ? '−' : '+'}
            </span>
          </button>
          <div className="c2-razon-body">
            <p>{r.d}</p>
          </div>
        </div>
      ))}
    </div>
  )
}

/** Tabla 2.14 como ruta del proyecto. */
export function RutaDavid() {
  const [s, setS] = useState(1)
  const c = CAP_DAVID[s]
  return (
    <div className="c2-ruta wide">
      <ol className="c2-ruta-stops">
        {CAP_DAVID.map((x, k) => (
          <li key={x.cap} className={`${s === k ? 'on' : ''} ${k < s ? 'done' : ''}`}>
            <button onClick={() => (setS(k), playBlip(0.9 + k * 0.08))} aria-pressed={s === k}>
              <span>{x.cap.split('.')[0]}</span>
            </button>
          </li>
        ))}
      </ol>
      <div className="c2-ruta-card" key={s}>
        <h4>Capítulo {c.cap}</h4>
        <dl>
          <dt>Etapa o fase del modelo</dt>
          <dd>{c.et}</dd>
          <dt>Instrumentos y productos</dt>
          <dd>{c.ins}</dd>
        </dl>
        {c.to !== 'cap2' && (
          <button className="btn ghost" onClick={() => scrollToId(c.to)}>
            Ir a esta parada →
          </button>
        )}
      </div>
    </div>
  )
}
