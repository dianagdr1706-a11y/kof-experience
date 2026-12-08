import { useState } from 'react'
import Chapter from '../../core/Chapter.jsx'
import { Section, Sub, Reveal, Figure, DocTable, Callout, ReadMore, BubbleList, CountUp, useInView } from '../../core/ui.jsx'
import { playBlip, playClink } from '../../core/sound.js'
import {
  INTRO,
  INGREDIENTES,
  FACTORES,
  MATRICES,
  RIESGOS,
  PRIORIDADES,
  ESTRATEGIAS,
  CUADRANTES,
  PEYEA,
  PEYEA_VECTOR,
  PEYEA_FOCOS,
  BCG_CATS,
  BCG_UNITS,
  BCG_OTROS,
  SUSTENTABILIDAD,
  SUS_INDICADORES,
  JERARQUIA,
} from './data.js'
import './cap4.css'

export const meta = {
  id: 'cap4',
  stop: 6,
  roman: 'IV',
  short: 'Cap. IV',
  title: 'Diseño de estrategias',
  creative: 'La fórmula',
  kicker: 'Capítulo IV',
  tagline: 'Donde los ingredientes del diagnóstico se mezclan para crear la fórmula estratégica de KOF.',
  sections: [
    { id: 'c4-intro', title: '4.1 Introducción' },
    { id: 'c4-diagnostico', title: '4.2 Diagnóstico estratégico' },
    { id: 'c4-foda', title: '4.3 Estrategias FODA' },
    { id: 'c4-peyea', title: '4.4 Matriz PEYEA' },
    { id: 'c4-bcg', title: '4.5 Matriz BCG' },
    { id: 'c4-sustentabilidad', title: '4.6 Sustentabilidad' },
    { id: 'c4-jerarquia', title: '4.7 Jerarquización' },
  ],
  notes: {
    default: 'Capítulo IV: la fórmula. Del diagnóstico salen ocho estrategias, la postura PEYEA, la cartera BCG, la sustentabilidad y el orden de prioridad.',
    'c4-intro': 'Retomamos FODA, EFE y EFI del Capítulo III. Herramientas de David: FO/FA/DO/DA, PEYEA y BCG. Aclarar que son propuestas del equipo, no decisiones de KOF.',
    'c4-diagnostico': 'Claves F1–F5, D1–D5, O1–O5, A1–A5. EFE 3.09 (O 1.75, A 1.34) y EFI 2.71 (F 2.06, D 0.65). Riesgo fiscal crítico de 25 puntos. Cuatro prioridades.',
    'c4-foda': 'Ocho estrategias, dos por cuadrante. Tocar cada cuadrante para ver contexto, acciones y resultado esperado. Destacar FA1 por el IEPS de Ps. 3.0818/L.',
    'c4-peyea': 'FF +4.5, VC −3.4, FI +4.5, EE −4. Vector (1.1, 0.5): agresivo, pero cerca del origen, por eso crecimiento selectivo.',
    'c4-bcg': 'Sudamérica estrella (42.5% de ingresos, +38.9% utilidad de operación 9M26); México y Centroamérica vaca lechera (57.5%, −8.6%). Ningún perro asignado.',
    'c4-sustentabilidad': 'Cuatro líneas: agua, economía circular, energía limpia y abastecimiento responsable, con seis indicadores.',
    'c4-jerarquia': 'Podio: FA1, DO1 y FA2. Luego DO2, FO1, FO2, DA2 y DA1. Invitar a reordenar y comparar con el orden del documento.',
  },
}

const byId = Object.fromEntries(ESTRATEGIAS.map((e) => [e.id, e]))

/* ---------- 4.1 La fórmula ---------- */
function Formula() {
  return (
    <div className="c4-formula wide">
      {INGREDIENTES.map((g, i) => (
        <Reveal key={g.k} delay={i * 0.08} className="c4-ingr">
          <span className="c4-ingr-n">{i + 1}</span>
          <b>{g.k}</b>
          <small>{g.d}</small>
        </Reveal>
      ))}
      <Reveal delay={0.45} className="c4-ingr result">
        <span className="c4-ingr-n">=</span>
        <b>Fórmula estratégica de KOF</b>
        <small>8 estrategias jerarquizadas</small>
      </Reveal>
    </div>
  )
}

/* ---------- 4.2 Diagnóstico ---------- */
function Despensa() {
  const [sel, setSel] = useState('F1')
  const group = sel[0]
  const text = FACTORES[group].items.find(([k]) => k === sel)?.[1]
  return (
    <div className="c4-despensa wide">
      <div className="c4-jars">
        {Object.entries(FACTORES).map(([g, f]) => (
          <div key={g} className={`c4-jar g-${g}`}>
            <div className="c4-jar-head">
              <span>{g}</span>
              {f.name}
            </div>
            <div className="c4-jar-keys">
              {f.items.map(([k]) => (
                <button key={k} className={sel === k ? 'on' : ''} onClick={() => (setSel(k), playBlip(1 + Number(k[1]) * 0.06))} aria-pressed={sel === k}>
                  {k}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className={`c4-jar-detail g-${group}`} key={sel} aria-live="polite">
        <span className="c4-key">{sel}</span>
        <p>{text}</p>
      </div>
      <ReadMore label="Ver la tabla completa de claves de factores estratégicos">
        <DocTable
          compact
          caption="Claves de los factores estratégicos"
          columns={['Clave', 'Factor estratégico']}
          rows={Object.values(FACTORES).flatMap((f) => f.items)}
          source="Fuente: elaboración propia con base en las matrices del Capítulo III."
        />
      </ReadMore>
    </div>
  )
}

function Gauge({ m, v, i, parts }) {
  const [ref, inView] = useInView({ threshold: 0.4 })
  const ang = -90 + ((v - 1) / 3) * 180
  return (
    <div ref={ref} className="c4-gauge">
      <svg viewBox="0 0 200 120" role="img" aria-label={`${m}: ${v} de 4`}>
        <path d="M20,110 A80,80 0 0 1 180,110" className="c4-gauge-track" />
        <path d="M20,110 A80,80 0 0 1 100,30" className="c4-gauge-low" />
        <path d="M100,30 A80,80 0 0 1 180,110" className="c4-gauge-high" />
        {[1, 2, 2.5, 3, 4].map((t) => {
          const a = ((-180 + ((t - 1) / 3) * 180) * Math.PI) / 180
          return (
            <text key={t} x={100 + Math.cos(a) * 64} y={112 + Math.sin(a) * 64} className="c4-gauge-tick">
              {t}
            </text>
          )
        })}
        <g className="c4-needle" style={{ transform: `rotate(${inView ? ang : -90}deg)` }}>
          <line x1="100" y1="110" x2="100" y2="40" />
          <circle cx="100" cy="110" r="8" />
        </g>
      </svg>
      <div className="c4-gauge-val">
        <span className="eyebrow">Matriz {m}</span>
        <b>
          <CountUp value={v} decimals={2} />
        </b>
        <small>{i}</small>
      </div>
      <div className="c4-split">
        {parts.map(([n, x], k) => (
          <span key={n} className={`k${k}`} style={{ flex: x }}>
            {n} {x.toFixed(2)}
          </span>
        ))}
      </div>
    </div>
  )
}

function Riesgos() {
  return (
    <div className="c4-riesgos wide">
      {RIESGOS.map((r, i) => (
        <Reveal key={r.r} delay={i * 0.08} className="c4-riesgo">
          <span className="c4-riesgo-t">
            {r.r} {r.tag && <em>{r.tag}</em>}
          </span>
          <span className="c4-riesgo-bar">
            <i style={{ '--w': `${(r.v / 25) * 100}%` }} />
          </span>
          <b>{r.v}</b>
        </Reveal>
      ))}
      <div className="doc-source">Exposición de los riesgos identificados en el Capítulo III (puntos).</div>
    </div>
  )
}

/* ---------- 4.3 FODA ---------- */
function Mix({ mix }) {
  return (
    <div className="c4-mix">
      <div className="c4-mix-bar">
        {mix.map(([n, v, c]) => (
          <span key={n} style={{ flex: v, background: c }} title={`${n}: ${v}%`}>
            {v.toFixed(1)}%
          </span>
        ))}
      </div>
      <div className="c4-mix-legend">
        {mix.map(([n, , c]) => (
          <span key={n}>
            <i style={{ background: c }} />
            {n}
          </span>
        ))}
      </div>
      <small className="muted">Volumen de KOF en 2025 por categoría.</small>
    </div>
  )
}

function Foda() {
  const [sel, setSel] = useState('FO1')
  const e = byId[sel]
  const q = CUADRANTES[e.q]
  const cell = (qid) => (
    <div className={`c4-cell q-${qid} ${e.q === qid ? 'on' : ''}`}>
      <span className="c4-cell-q">{qid}</span>
      <small>{CUADRANTES[qid].verbo}</small>
      <div className="c4-cell-btns">
        {ESTRATEGIAS.filter((s) => s.q === qid).map((s) => (
          <button key={s.id} className={sel === s.id ? 'on' : ''} onClick={() => (setSel(s.id), playBlip(1.2))} aria-pressed={sel === s.id}>
            <b>{s.id}</b>
            <span>{s.short}</span>
          </button>
        ))}
      </div>
    </div>
  )
  return (
    <div className="c4-foda wide">
      <div className="c4-matrix">
        <span className="c4-mh corner" />
        <span className="c4-mh col">
          <b>O</b> Oportunidades
        </span>
        <span className="c4-mh col">
          <b>A</b> Amenazas
        </span>
        <span className="c4-mh row">
          <b>F</b> Fortalezas
        </span>
        {cell('FO')}
        {cell('FA')}
        <span className="c4-mh row">
          <b>D</b> Debilidades
        </span>
        {cell('DO')}
        {cell('DA')}
      </div>
      <article className="c4-strat" key={sel}>
        <div className="c4-strat-mixer" aria-hidden="true">
          <span className={`c4-drop g-${q.a}`}>{q.a}</span>
          <span className="c4-op">+</span>
          <span className={`c4-drop g-${q.b}`}>{q.b}</span>
          <span className="c4-op">=</span>
          <span className="c4-drop res">{e.id}</span>
        </div>
        <div className="eyebrow">
          Estrategia {e.id} · {q.name}
        </div>
        <h3>{e.t}</h3>
        {e.stats && (
          <div className="c4-strat-stats">
            {e.stats.map(([v, l]) => (
              <span key={l}>
                <b>{v}</b>
                {l}
              </span>
            ))}
          </div>
        )}
        {e.txt.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
        {e.mix && <Mix mix={e.mix} />}
        <div className="c4-strat-cols">
          <div>
            <h4>Acciones principales</h4>
            <BubbleList items={e.acc} />
          </div>
          <div className="c4-strat-res">
            <h4>Resultado esperado</h4>
            <p>{e.res}</p>
          </div>
        </div>
      </article>
    </div>
  )
}

/* ---------- 4.4 PEYEA ---------- */
const S = 28 // px por unidad
const C = 200
const px = (x) => C + x * S
const py = (y) => C - y * S

function PeyeaPlot({ focus }) {
  const [ref, inView] = useInView({ threshold: 0.3 })
  const pts = { FF: [0, 4.5], EE: [0, -4], VC: [-3.4, 0], FI: [4.5, 0] }
  const poly = ['FF', 'FI', 'EE', 'VC'].map((k) => `${px(pts[k][0])},${py(pts[k][1])}`).join(' ')
  const { x, y } = PEYEA_VECTOR
  const ticks = [-6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6]
  return (
    <svg ref={ref} viewBox="0 0 400 400" className={`c4-peyea-svg ${inView ? 'in' : ''}`} role="img" aria-label={`Matriz PEYEA: vector direccional en (${x}, ${y}), cuadrante agresivo`}>
      <defs>
        <marker id="c4-arrow" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill="var(--red)" />
        </marker>
      </defs>
      <rect x={C} y={C - 6 * S} width={6 * S} height={6 * S} className="c4-q agresivo" />
      <rect x={C - 6 * S} y={C - 6 * S} width={6 * S} height={6 * S} className="c4-q" />
      <rect x={C - 6 * S} y={C} width={6 * S} height={6 * S} className="c4-q" />
      <rect x={C} y={C} width={6 * S} height={6 * S} className="c4-q" />
      <text x={C + 3 * S} y={C - 4.6 * S} className="c4-qlabel hot">
        AGRESIVO
      </text>
      <text x={C - 3 * S} y={C - 4.6 * S} className="c4-qlabel">
        CONSERVADOR
      </text>
      <text x={C - 3 * S} y={C + 5 * S} className="c4-qlabel">
        DEFENSIVO
      </text>
      <text x={C + 3 * S} y={C + 5 * S} className="c4-qlabel">
        COMPETITIVO
      </text>
      <line x1={C - 6 * S} x2={C + 6 * S} y1={C} y2={C} className="c4-axis" />
      <line y1={C - 6 * S} y2={C + 6 * S} x1={C} x2={C} className="c4-axis" />
      {ticks.map((t) => (
        <g key={t} className="c4-tick">
          <line x1={px(t)} x2={px(t)} y1={C - 3} y2={C + 3} />
          <text x={px(t)} y={C + 14}>
            {t}
          </text>
          <line y1={py(t)} y2={py(t)} x1={C - 3} x2={C + 3} />
          <text y={py(t) + 3} x={C - 8} textAnchor="end">
            {t}
          </text>
        </g>
      ))}
      <text x={C + 6} y={C - 6 * S + 12} className={`c4-axname ${focus === 'FF' ? 'on' : ''}`}>
        FF · Fuerza financiera
      </text>
      <text x={C + 6} y={C + 6 * S - 4} className={`c4-axname ${focus === 'EE' ? 'on' : ''}`}>
        EE · Estabilidad del entorno
      </text>
      <text x={C - 6 * S + 2} y={C - 8} className={`c4-axname ${focus === 'VC' ? 'on' : ''}`}>
        VC · Ventaja competitiva
      </text>
      <text x={C + 6 * S - 2} y={C - 8} textAnchor="end" className={`c4-axname ${focus === 'FI' ? 'on' : ''}`}>
        FI · Fuerza de la industria
      </text>
      <polygon points={poly} className="c4-poly" />
      {Object.entries(pts).map(([k, [a, b]]) => (
        <g key={k} className={`c4-dim ${focus === k ? 'on' : ''}`}>
          <circle cx={px(a)} cy={py(b)} r={focus === k ? 8 : 5} />
        </g>
      ))}
      <line x1={C} y1={C} x2={px(x)} y2={py(y)} className="c4-vector" markerEnd="url(#c4-arrow)" pathLength="1" />
      <circle cx={px(x)} cy={py(y)} r="7" className="c4-vpoint" />
      <circle cx={px(x)} cy={py(y)} r="7" className="c4-vpulse" />
      <g className="c4-vlabel">
        <rect x={px(x) + 10} y={py(y) - 34} width="78" height="22" rx="11" />
        <text x={px(x) + 49} y={py(y) - 19}>
          ({x}, {y})
        </text>
      </g>
    </svg>
  )
}

function Rating({ v }) {
  const w = (Math.abs(v) / 6) * 50
  return (
    <span className="c4-rating" aria-label={`Calificación ${v > 0 ? '+' : ''}${v}`}>
      <i className={v < 0 ? 'neg' : 'pos'} style={{ width: `${w}%`, [v < 0 ? 'right' : 'left']: '50%' }} />
      <b>
        {v > 0 ? '+' : ''}
        {v}
      </b>
    </span>
  )
}

function Peyea() {
  const [dim, setDim] = useState('FF')
  const d = PEYEA.find((p) => p.id === dim)
  const sign = (n) => (n > 0 ? `+${n}` : `${n}`)
  return (
    <div className="c4-peyea wide">
      <div className="c4-peyea-grid">
        <div className="c4-peyea-plot">
          <PeyeaPlot focus={dim} />
        </div>
        <div className="c4-peyea-side">
          <div className="c4-dims" role="tablist" aria-label="Dimensiones de la PEYEA">
            {PEYEA.map((p) => (
              <button key={p.id} role="tab" aria-selected={dim === p.id} className={`${dim === p.id ? 'on' : ''} ${p.avg < 0 ? 'neg' : 'pos'}`} onClick={() => (setDim(p.id), playBlip(1.1))}>
                <small>{p.id}</small>
                <b>{sign(p.avg)}</b>
                <span>{p.name}</span>
              </button>
            ))}
          </div>
          <div className="c4-dim-table" key={dim}>
            <h4>
              {d.name} <span className="pill">{d.axis === 'y' ? 'Eje Y' : 'Eje X'}</span>
            </h4>
            <ul>
              {d.rows.map(([f, ev, c]) => (
                <li key={f}>
                  <div>
                    <b>{f}</b>
                    <small>{ev}</small>
                  </div>
                  <Rating v={c} />
                </li>
              ))}
            </ul>
            <div className="c4-dim-avg">
              Promedio {d.id}: <b>{sign(d.avg)}</b>
            </div>
          </div>
        </div>
      </div>
      <Callout variant="formula" title="Cálculo del vector direccional (cálculo del equipo)">
        <p>
          Eje X = VC + FI = (−3.4) + (+4.5) = <b>+1.1</b> · Eje Y = FF + EE = (+4.5) + (−4) = <b>+0.5</b>
        </p>
        <p>
          El vector apunta a <b>(1.1, 0.5)</b>: cuadrante <b>agresivo</b>, pero cerca del origen.
        </p>
      </Callout>
    </div>
  )
}

/* ---------- 4.5 BCG ---------- */
function capPath(cx, cy, r, teeth = 24) {
  const pts = []
  for (let i = 0; i < teeth * 2; i++) {
    const a = (i / (teeth * 2)) * Math.PI * 2
    const rr = i % 2 ? r * 0.9 : r
    pts.push(`${(cx + Math.cos(a) * rr).toFixed(1)},${(cy + Math.sin(a) * rr).toFixed(1)}`)
  }
  return `M${pts.join('L')}Z`
}

// Escala por cuadrante: mitad izquierda 0–10% de ingresos, mitad derecha 10–70%; abajo −20–0%, arriba 0–50%.
const BW = 560
const BH = 420
const bx = (s) => (s <= 10 ? 60 + (s / 10) * 250 : 310 + ((s - 10) / 60) * 230)
const by = (g) => (g >= 0 ? 210 - (g / 50) * 190 : 210 + (-g / 20) * 190)

function Bcg() {
  const [sel, setSel] = useState('sud')
  const [hover, setHover] = useState(null)
  const [ref, inView] = useInView({ threshold: 0.25 })
  const show = hover || sel
  const u = BCG_UNITS.find((b) => b.id === show)
  return (
    <div className="c4-bcg wide">
      <div className="c4-bcg-chart">
        <svg ref={ref} viewBox={`0 0 ${BW} ${BH + 30}`} className={inView ? 'in' : ''} role="img" aria-label="Matriz BCG de KOF: Sudamérica estrella y México y Centroamérica vaca lechera">
          <rect x="60" y="20" width="250" height="190" className="c4-bq q-int" />
          <rect x="310" y="20" width="230" height="190" className="c4-bq q-est" />
          <rect x="60" y="210" width="250" height="190" className="c4-bq q-per" />
          <rect x="310" y="210" width="230" height="190" className="c4-bq q-vac" />
          <text x="72" y="42" className="c4-bql">
            INTERROGANTES
          </text>
          <text x="508" y="200" textAnchor="end" className="c4-bql">
            ESTRELLAS
          </text>
          <path d="M521,185 l5,11 12,1 -9,8 3,12 -11,-6 -11,6 3,-12 -9,-8 12,-1z" className="c4-star" />
          <text x="72" y="392" className="c4-bql">
            PERROS
          </text>
          <text x="528" y="392" textAnchor="end" className="c4-bql">
            VACAS LECHERAS
          </text>
          {[0, 5, 10, 30, 50, 70].map((t) => (
            <text key={t} x={bx(t)} y={BH + 14} className="c4-btick">
              {t}%
            </text>
          ))}
          {[-20, -10, 0, 25, 50].map((t) => (
            <text key={t} x="52" y={by(t) + 4} className="c4-btick" textAnchor="end">
              {t > 0 ? '+' : ''}
              {t}%
            </text>
          ))}
          <text x={300} y={BH + 30} className="c4-baxis">
            Participación en los ingresos consolidados (umbral: 10%) →
          </text>
          <text transform={`translate(14 ${BH / 2}) rotate(-90)`} className="c4-baxis">
            Variación de la utilidad de operación 9M26 (umbral: 0%) →
          </text>
          <g className="c4-ghost" transform={`translate(185 125)`}>
            <path d={capPath(0, 0, 30)} />
            <text y="9">?</text>
          </g>
          <text x="185" y="180" className="c4-ghost-t">
            por verificar
          </text>
          <text x="185" y="300" className="c4-ghost-t">
            sin unidades asignadas
          </text>
          {BCG_UNITS.map((b, i) => {
            const r = 9 * Math.sqrt(b.share)
            const cx = bx(b.share)
            const cy = by(b.growth)
            return (
              <g
                key={b.id}
                className={`c4-cap ${show === b.id ? 'on' : ''}`}
                style={{ '--d': `${i * 0.25}s`, transformOrigin: `${cx}px ${cy}px` }}
                tabIndex={0}
                role="button"
                aria-label={`${b.name}: ${b.cat}, ${b.share}% de ingresos, ${b.growth}% utilidad de operación`}
                onMouseEnter={() => setHover(b.id)}
                onMouseLeave={() => setHover(null)}
                onFocus={() => setHover(b.id)}
                onBlur={() => setHover(null)}
                onClick={() => (setSel(b.id), playClink())}
                onKeyDown={(ev) => (ev.key === 'Enter' || ev.key === ' ') && (ev.preventDefault(), setSel(b.id))}
              >
                <g className="c4-cap-float">
                  <path d={capPath(cx, cy, r)} className="c4-cap-edge" />
                  <circle cx={cx} cy={cy} r={r * 0.74} className="c4-cap-face" />
                  <circle cx={cx} cy={cy} r={r * 0.62} className="c4-cap-ring" />
                  <text x={cx} y={cy - 4} className="c4-cap-name">
                    {b.id === 'sud' ? 'Sudamérica' : 'México y CA'}
                  </text>
                  <text x={cx} y={cy + 14} className="c4-cap-val">
                    {b.share}%
                  </text>
                </g>
              </g>
            )
          })}
        </svg>
        <small className="muted">Tamaño de cada corcholata: participación en los ingresos. Escala de los ejes ajustada por cuadrante para que ambas unidades se lean.</small>
      </div>
      <aside className={`c4-bcg-card c-${u.id}`} aria-live="polite">
        <span className="pill red">{u.cat}</span>
        <h3>{u.name}</h3>
        <div className="c4-bcg-nums">
          <div>
            <b>{u.share}%</b>
            <small>de los ingresos</small>
          </div>
          <div>
            <b>
              {u.growth > 0 ? '+' : ''}
              {u.growth}%
            </b>
            <small>utilidad de operación 9M26</small>
          </div>
        </div>
        <p>{u.txt}</p>
        <div className="c4-bcg-switch">
          {BCG_UNITS.map((b) => (
            <button key={b.id} className={`btn ${sel === b.id ? '' : 'ghost'}`} onClick={() => setSel(b.id)}>
              {b.name}
            </button>
          ))}
        </div>
      </aside>
    </div>
  )
}

/* ---------- 4.6 Sustentabilidad ---------- */
const ICONS = {
  agua: <path d="M24 6 C24 6 10 22 10 31 a14 14 0 0 0 28 0 C38 22 24 6 24 6z" />,
  ciclo: (
    <>
      <path d="M24 8 a16 16 0 0 1 14 8" />
      <path d="M38 30 a16 16 0 0 1 -14 10" />
      <path d="M10 32 a16 16 0 0 1 2 -18" />
      <path d="M34 10 l5 6 -7 1" />
      <path d="M28 42 l-6 -2 4 -6" />
      <path d="M8 18 l4 -5 3 7" />
    </>
  ),
  rayo: <path d="M27 4 L12 27 h11 l-3 17 16 -24 h-11z" />,
  mano: (
    <>
      <path d="M6 28 l10 -8 8 3 h8 a3 3 0 0 1 0 6 h-8" />
      <path d="M16 20 l8 -6 10 4 8 -4" />
      <path d="M6 28 l8 12 h14 l14 -12" />
    </>
  ),
}

function Sustentabilidad() {
  return (
    <div className="c4-sus wide">
      {SUSTENTABILIDAD.map((s, i) => (
        <Reveal key={s.n} delay={i * 0.08} className="c4-sus-card">
          <svg viewBox="0 0 48 48" className="c4-sus-ico" aria-hidden="true">
            {ICONS[s.icon]}
          </svg>
          <span className="c4-sus-n">{s.n}</span>
          <h4>{s.t}</h4>
          <BubbleList items={s.acc} />
        </Reveal>
      ))}
    </div>
  )
}

/* ---------- 4.7 Jerarquización ---------- */
function MiniBottle({ id, rank }) {
  return (
    <svg viewBox="0 0 40 100" className="c4-mb" aria-hidden="true">
      <path d="M15 4 h10 v12 c0 8 9 14 9 30 v44 c0 4 -3 6 -6 6 h-16 c-3 0 -6 -2 -6 -6 v-44 c0 -16 9 -22 9 -30z" className="c4-mb-glass" />
      <rect x="14" y="0" width="12" height="6" rx="1.5" className="c4-mb-cap" />
      <rect x="6" y="52" width="28" height="18" className="c4-mb-label" />
      <text x="20" y="65">
        {id}
      </text>
      {rank && (
        <text x="20" y="86" className="c4-mb-rank">
          {rank}
        </text>
      )}
    </svg>
  )
}

function Podio() {
  const [sel, setSel] = useState(0)
  const [mine, setMine] = useState(null)
  const [ref, inView] = useInView({ threshold: 0.25 })
  const item = JERARQUIA[sel]
  const e = byId[item.id]
  const top = [1, 0, 2]
  const move = (i, d) => {
    const arr = [...mine]
    const j = i + d
    if (j < 0 || j >= arr.length) return
    ;[arr[i], arr[j]] = [arr[j], arr[i]]
    setMine(arr)
    playBlip(1 + j * 0.05)
  }
  const hits = mine ? mine.filter((id, i) => JERARQUIA[i].id === id).length : 0
  return (
    <div className="c4-rank wide">
      <div ref={ref} className={`c4-podio ${inView ? 'in' : ''}`}>
        {top.map((k) => (
          <button key={k} className={`c4-step p${k + 1} ${sel === k ? 'on' : ''}`} onClick={() => (setSel(k), playClink())} aria-label={`Lugar ${k + 1}: ${byId[JERARQUIA[k].id].short}`}>
            <MiniBottle id={JERARQUIA[k].id} />
            <span className="c4-step-block">
              <b>{k + 1}</b>
              <small>{byId[JERARQUIA[k].id].short}</small>
            </span>
          </button>
        ))}
      </div>
      <div className="c4-crate" role="list" aria-label="Lugares 4 a 8">
        {JERARQUIA.slice(3).map((j, i) => (
          <Reveal key={j.id} delay={i * 0.07} role="listitem">
            <button className={`c4-slot ${sel === i + 3 ? 'on' : ''}`} aria-label={`${i + 4}. ${j.id}: ${byId[j.id].short}`} onClick={() => (setSel(i + 3), playBlip(1.3))}>
              <MiniBottle id={j.id} rank={i + 4} />
              <small>{byId[j.id].short}</small>
            </button>
          </Reveal>
        ))}
      </div>
      <div className="c4-rank-detail" key={sel} aria-live="polite">
        <span className="c4-rank-n">{sel + 1}</span>
        <div>
          <div className="eyebrow">
            {item.id} · {CUADRANTES[e.q].name}
          </div>
          <h4>{e.short}</h4>
          <p>{item.why}</p>
        </div>
      </div>

      <div className="c4-mine">
        <div className="c4-mine-head">
          <div>
            <h4>¿Tú cómo las ordenarías?</h4>
            <p className="muted">Mueve las botellas con las flechas y compara tu orden con el del documento.</p>
          </div>
          {!mine ? (
            <button className="btn" onClick={() => setMine([...JERARQUIA.map((j) => j.id)].reverse())}>
              Ordenar yo
            </button>
          ) : (
            <button className="btn ghost" onClick={() => setMine(null)}>
              Cerrar
            </button>
          )}
        </div>
        {mine && (
          <>
            <ol className="c4-mine-list">
              {mine.map((id, i) => (
                <li key={id} className={JERARQUIA[i].id === id ? 'hit' : ''}>
                  <span className="c4-mine-n">{i + 1}</span>
                  <b>{id}</b>
                  <span>{byId[id].short}</span>
                  <span className="c4-mine-btns">
                    <button onClick={() => move(i, -1)} disabled={i === 0} aria-label={`Subir ${id}`}>
                      ↑
                    </button>
                    <button onClick={() => move(i, 1)} disabled={i === mine.length - 1} aria-label={`Bajar ${id}`}>
                      ↓
                    </button>
                  </span>
                </li>
              ))}
            </ol>
            <div className={`c4-mine-score ${hits === 8 ? 'win' : ''}`}>
              Coincides con el documento en <b>{hits} de 8</b> lugares.{' '}
              {hits === 8 ? '¡Fórmula exacta!' : 'Las botellas en verde ya están en su lugar.'}
            </div>
          </>
        )}
      </div>
    </div>
  )
}

export default function Cap4() {
  return (
    <Chapter meta={meta}>
      <Section id="c4-intro" num="4.1" title="Introducción" kicker="La fórmula secreta">
        {INTRO.map((p, i) => (
          <p key={i} className={i === 0 ? 'lead' : ''}>
            {p}
          </p>
        ))}
        <Formula />
        <Callout variant="nota" title="Propuestas del equipo">
          Las estrategias y calificaciones que se presentan a continuación constituyen propuestas del equipo y no decisiones adoptadas oficialmente por Coca-Cola FEMSA.
        </Callout>
      </Section>

      <Section id="c4-diagnostico" num="4.2" title="Diagnóstico estratégico para el diseño de estrategias" kicker="Los ingredientes">
        <p>Antes de desarrollar las estrategias, es necesario recuperar los principales factores identificados en las matrices del Capítulo III. Para mantener la correspondencia entre los factores y las estrategias, se utilizarán las siguientes claves. <b>Toca cada clave</b> para leer el factor.</p>
        <Despensa />
        <Sub>El punto de partida: EFE y EFI</Sub>
        <p>Los resultados cuantitativos de las matrices de evaluación permiten establecer el punto de partida:</p>
        <div className="c4-gauges wide">
          {MATRICES.map((m) => (
            <Reveal key={m.m}>
              <Gauge {...m} />
            </Reveal>
          ))}
        </div>
        <DocTable compact columns={['Matriz', 'Resultado', 'Interpretación']} rows={MATRICES.map((m) => [m.m, m.v.toFixed(2), m.i])} numeric={[1]} source="Fuente: elaboración propia con base en el Capítulo III." />
        <p>
          La EFE muestra una puntuación de 1.75 en oportunidades y 1.34 en amenazas. Esto significa que la empresa aprovecha adecuadamente sus oportunidades, pero todavía necesita fortalecer su capacidad de respuesta frente a las presiones fiscales y contractuales.
        </p>
        <p>
          Por otra parte, la EFI evidencia que las fortalezas aportan 2.06 puntos, mientras que las debilidades representan 0.65 puntos. Las principales vulnerabilidades son la concentración del portafolio y la dependencia de México y Brasil, que conjuntamente representan aproximadamente <b>74.9% de los ingresos de 2025</b>.
        </p>
        <Sub>Riesgos que hay que tener presentes</Sub>
        <p>La presión fiscal sobre los refrescos alcanzó una exposición crítica de 25 puntos; la concentración geográfica y cambiaria obtuvo 20 puntos; y los riesgos ambientales y tecnológicos alcanzaron 16 puntos cada uno.</p>
        <Riesgos />
        <Sub>Cuatro prioridades</Sub>
        <p>A partir de estos resultados se identifican cuatro prioridades:</p>
        <div className="c4-prior wide">
          {PRIORIDADES.map((p, i) => (
            <Reveal key={i} delay={i * 0.08} className="c4-prior-item">
              <span>{i + 1}</span>
              <p>{p}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section id="c4-foda" num="4.3" title="Elaboración de estrategias mediante la matriz FODA" kicker="Mezclar los ingredientes">
        <p>
          Cada estrategia sale de combinar dos ingredientes del diagnóstico: fortalezas o debilidades con oportunidades o amenazas. Se proponen ocho estrategias, dos por cuadrante. <b>Toca una estrategia</b> en la matriz para ver su contexto, sus acciones principales y su resultado esperado.
        </p>
        <Foda />
      </Section>

      <Section id="c4-peyea" num="4.4" title="Matriz PEYEA" kicker="La postura estratégica">
        <p>
          La Matriz PEYEA permite identificar la postura estratégica que debe adoptar Coca-Cola FEMSA considerando cuatro dimensiones: fuerza financiera, ventaja competitiva, estabilidad del entorno y fuerza de la industria. A partir de estas dimensiones se determina si la empresa debe adoptar una postura agresiva, competitiva, conservadora o defensiva. <b>Elige una dimensión</b> para ver su evaluación de factores.
        </p>
        <Peyea />
        <p>El resultado obtenido indica que Coca-Cola FEMSA cuenta con condiciones internas y financieras favorables para adoptar una postura estratégica agresiva.</p>
        <p>
          Esta posición se explica principalmente por su solidez financiera, infraestructura industrial, liderazgo en distribución y capacidad tecnológica. Asimismo, las oportunidades de crecimiento en Sudamérica y la digitalización del comercio B2B representan factores que pueden impulsar su expansión.
        </p>
        <Callout variant="alerta" title="Agresiva, pero cerca del origen">
          La coordenada se encuentra relativamente cerca del origen, por lo que la postura agresiva no debe interpretarse como una recomendación de realizar inversiones indiscriminadas.
        </Callout>
        <p>Se recomienda adoptar una estrategia de crecimiento selectivo, concentrando los recursos en:</p>
        <BubbleList items={PEYEA_FOCOS} />
        <p>En conclusión, KOF presenta condiciones para crecer y fortalecer su posición competitiva, pero deberá mantener controles financieros y operativos para evitar que las amenazas externas afecten su rentabilidad.</p>
        <ReadMore label="Ver las cuatro tablas de evaluación de factores y la figura original">
          {PEYEA.map((p) => (
            <DocTable
              key={p.id}
              compact
              caption={p.name}
              columns={['Factor', 'Evidencia en KOF', 'Calif.']}
              rows={[...p.rows.map(([f, ev, c]) => [f, ev, `${c > 0 ? '+' : ''}${c}`]), [`Promedio ${p.id}`, '', `${p.avg > 0 ? '+' : ''}${p.avg}`]]}
              highlight={(r, i) => i === p.rows.length}
              numeric={[2]}
            />
          ))}
          <Figure src="./media/fig-4-1-peyea.png" caption="Matriz PEYEA de Coca-Cola FEMSA" source="Fuente: elaboración propia." maxWidth={620} />
        </ReadMore>
      </Section>

      <Section id="c4-bcg" num="4.5" title="Matriz BCG" kicker="La cartera en corcholatas">
        <p>La matriz BCG permite evaluar las unidades de negocio de una organización a partir de su participación relativa de mercado y su crecimiento, clasificándolas en cuatro categorías:</p>
        <div className="c4-bcg-cats wide">
          {BCG_CATS.map(([c, d], i) => (
            <Reveal key={c} delay={i * 0.06} className={`c4-bcg-cat k${i}`}>
              <b>{c}</b>
              <small>{d}</small>
            </Reveal>
          ))}
        </div>
        <p>
          Para efectos de esta matriz se considera <b>alta participación</b> una contribución superior al 10% de los ingresos consolidados y <b>alto crecimiento</b> una variación positiva de la utilidad de operación. <b>Pasa el cursor o toca cada corcholata</b> para ver sus datos.
        </p>
        <Bcg />
        <div className="grid-2 wide">
          {BCG_OTROS.map((o) => (
            <Reveal key={o.cat} className="label-card">
              <span className="label-tag">{o.cat}</span>
              <p>
                <b>{o.fig}</b>
              </p>
              <p className="c4-small">{o.txt}</p>
            </Reveal>
          ))}
        </div>
        <ReadMore label="Ver la figura original de la matriz BCG">
          <Figure src="./media/fig-4-2-bcg.png" caption="Matriz BCG de Coca-Cola FEMSA" source="Fuente: elaboración propia." maxWidth={620} />
        </ReadMore>
      </Section>

      <Section id="c4-sustentabilidad" num="4.6" title="Estrategia(s) de sustentabilidad" kicker="Una fórmula que cuida el planeta">
        <p>La estrategia de sustentabilidad se organiza en cuatro líneas de acción:</p>
        <Sustentabilidad />
        <DocTable caption="Indicadores de evaluación" columns={['Indicador', 'Propósito']} rows={SUS_INDICADORES} source="Fuente: elaboración propia." />
        <p>
          La implementación de esta estrategia puede generar beneficios ambientales y económicos. Una mayor eficiencia hídrica reduce la exposición a restricciones de abastecimiento, mientras que el reciclaje de materiales puede disminuir la dependencia de resinas vírgenes.
        </p>
        <Callout variant="dato" title="Conclusión">
          La sustentabilidad debe incorporarse como un componente permanente de la administración estratégica y no como una actividad independiente de las operaciones comerciales.
        </Callout>
      </Section>

      <Section id="c4-jerarquia" num="4.7" title="Jerarquización de estrategias" kicker="El podio de la fórmula">
        <p>
          La siguiente lista ordena las estrategias de mayor a menor prioridad. Las tres primeras suben al podio y las demás esperan en la caja. <b>Toca cada botella</b> para leer por qué quedó en ese lugar.
        </p>
        <Podio />
        <ReadMore label="Ver la lista completa del documento">
          <ol className="c4-doclist">
            {JERARQUIA.map((j) => (
              <li key={j.id}>
                <b>
                  {byId[j.id].short} ({j.id}).
                </b>{' '}
                {j.why}
              </li>
            ))}
          </ol>
        </ReadMore>
      </Section>
    </Chapter>
  )
}
