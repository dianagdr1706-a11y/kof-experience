import { useState } from 'react'
import Chapter from '../../core/Chapter.jsx'
import { Section, Sub, Reveal, Figure, DocTable, Callout, ReadMore, BubbleList, CountUp, useInView } from '../../core/ui.jsx'
import { playBlip, playClink } from '../../core/sound.js'
import {
  INTRO,
  PREMISAS,
  PREMISAS_FUENTE,
  HIPOTESIS,
  OLP,
  OLP_FUENTE,
  PERSPECTIVAS,
  KPI,
  KPI_FUENTE,
  SEMAFORO,
  BASE,
  ESCENARIOS,
  VALOR_ESPERADO,
  ALERTAS,
  CONCLUSION,
} from './data.js'
import './cap5.css'

export const meta = {
  id: 'cap5',
  stop: 7,
  roman: 'V',
  short: 'Cap. V',
  title: 'Construcción de escenarios',
  creative: 'El pronóstico',
  kicker: 'Capítulo V',
  tagline: 'Premisas, hipótesis, objetivos y el pronóstico de 2027 en tres botellas: pésimo, real y óptimo.',
  sections: [
    { id: 'c5-premisas', title: '5.1 Premisas del entorno' },
    { id: 'c5-hipotesis', title: '5.2 Hipótesis estratégica' },
    { id: 'c5-objetivos', title: '5.3 Objetivos 2030' },
    { id: 'c5-kpi', title: '5.4 Objetivos y KPI 2027' },
    { id: 'c5-escenarios', title: '5.5 Escenarios 2027' },
    { id: 'c5-alertas', title: '5.6 Señales de alerta' },
    { id: 'c5-conclusion', title: '5.7 Conclusión' },
  ],
  notes: {
    default: 'Capítulo V: el pronóstico. De las estrategias jerarquizadas salen una hipótesis, seis objetivos a 2030, nueve KPI para 2027 y tres escenarios.',
    'c5-premisas': 'Ocho premisas: IEPS Ps. 3.0818/L, demanda moderada (+3.4% en 9M26), precio por caja +2.5%, inflación 3.96%, divisas, margen 19.9%, capex selectivo y sin planta nueva en 2027.',
    'c5-hipotesis': 'Si… entonces: capex y Juntos+ hacia agua, no carbonatadas y presentaciones accesibles; ERP estable; disciplina. Resultado: margen cercano a 20% y menor dependencia.',
    'c5-objetivos': 'Seis objetivos a 2030 con base y meta: refrescos 70% o menos, margen 20% o más, Juntos+ 1.8 M, México y Brasil 72% o menos, emisiones −38%, flujo Ps. 40,000 M.',
    'c5-kpi': 'Nueve KPI en cuatro perspectivas del cuadro de mando. Los semáforos usan los umbrales del tablero de control y reaccionan a la calculadora.',
    'c5-escenarios': 'Base 2026E: Ps. 309,834 M, 4,291.5 M de cajas y margen 19.9%. Pésimo 57,024, real 65,104 y óptimo 70,036 de EBITDA. Mover los sliders en vivo.',
    'c5-alertas': 'Cinco señales trimestrales que indican hacia qué escenario se mueve KOF. La más sensible: margen EBITDA menor a 19% dos trimestres seguidos.',
    'c5-conclusion': 'Riesgo más del lado del margen que del volumen. Son proyecciones del equipo y alimentan el plan de implementación del Capítulo VI.',
  },
}

const MINUS = '\u2212'
const num = (n, d = 0) => Math.abs(n).toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d })
const money = (n, d = 0) => (n < 0 ? MINUS : '') + num(n, d)
const pct = (n, d = 1) => (Math.round(n * 10 ** d) === 0 ? '' : n > 0 ? '+' : MINUS) + num(n, d) + '%'
const round1 = (n) => Math.round(n * 10) / 10
const byId = Object.fromEntries(ESCENARIOS.map((e) => [e.id, e]))

function compute({ v, p, m }) {
  const rev = BASE.rev * (1 + v / 100) * (1 + p / 100)
  const vol = BASE.vol * (1 + v / 100)
  const ebitda = rev * (m / 100)
  return {
    rev,
    vol,
    ebitda,
    revVar: (rev / BASE.rev - 1) * 100,
    ebitdaVar: (ebitda / BASE.ebitda - 1) * 100,
    ppc: rev / vol,
  }
}

const LIGHTS = ['verde', 'amarillo', 'rojo']
function lightFor(key, sim, r) {
  if (key === 'margin') return sim.m >= 20 ? 'verde' : sim.m >= 19 ? 'amarillo' : 'rojo'
  if (key === 'rev') {
    const g = round1(r.revVar)
    return g >= 5 ? 'verde' : g >= 2 ? 'amarillo' : 'rojo'
  }
  if (key === 'vol') return sim.v >= 2.5 ? 'verde' : sim.v >= 0 ? 'amarillo' : 'rojo'
  return null
}

/* ---------- iconos de clima ---------- */
function Weather({ kind, className = '' }) {
  return (
    <svg viewBox="0 0 64 64" className={`c5-wx c5-wx-${kind} ${className}`} aria-hidden="true">
      {kind === 'sun' && (
        <g>
          <g className="c5-wx-rays">
            {Array.from({ length: 8 }, (_, i) => (
              <line key={i} x1="32" y1="6" x2="32" y2="14" transform={`rotate(${i * 45} 32 32)`} />
            ))}
          </g>
          <circle cx="32" cy="32" r="13" className="c5-wx-sun" />
        </g>
      )}
      {kind === 'cloud' && (
        <g>
          <circle cx="40" cy="22" r="10" className="c5-wx-sun" />
          <path d="M18 46h28a9 9 0 0 0 0-18 13 13 0 0 0-25 3 7.5 7.5 0 0 0-3 15z" className="c5-wx-cloud" />
        </g>
      )}
      {kind === 'storm' && (
        <g>
          <path d="M16 38h30a9 9 0 0 0 0-18 13 13 0 0 0-25 3 7.5 7.5 0 0 0-5 15z" className="c5-wx-cloud dark" />
          <path d="M32 38l-6 11h7l-4 10 11-14h-7l4-7z" className="c5-wx-bolt" />
          <g className="c5-wx-rain">
            <line x1="18" y1="44" x2="15" y2="52" />
            <line x1="46" y1="44" x2="43" y2="52" />
          </g>
        </g>
      )}
    </svg>
  )
}

/* ---------- 5.1 Premisas: tablero del pronóstico ---------- */
function Premisas() {
  const [sel, setSel] = useState(0)
  const pr = PREMISAS[sel]
  return (
    <div className="c5-prem wide">
      <div className="c5-prem-grid" role="tablist" aria-label="Premisas del entorno">
        {PREMISAS.map((x, i) => (
          <button
            key={x.k}
            role="tab"
            aria-selected={sel === i}
            className={`c5-prem-tile ${sel === i ? 'on' : ''}`}
            style={{ '--d': `${i * 0.06}s` }}
            onClick={() => (setSel(i), playBlip(1 + i * 0.05))}
          >
            <small>Premisa {i + 1}</small>
            <b>{x.k}</b>
            <span>{x.big}</span>
          </button>
        ))}
      </div>
      <div className="c5-prem-detail" key={sel} role="tabpanel">
        <div className="c5-prem-head">
          <span className="c5-prem-n">{sel + 1}</span>
          <h4>{pr.k}</h4>
        </div>
        <div className="c5-prem-cols">
          <div>
            <div className="eyebrow">Dato de partida</div>
            <p>{pr.dato}</p>
          </div>
          <div className="c5-prem-arrow" aria-hidden="true">
            →
          </div>
          <div>
            <div className="eyebrow">Cómo se usa</div>
            <p>{pr.uso}</p>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ---------- 5.2 Hipótesis: si… entonces ---------- */
function Hipotesis() {
  const [ref, inView] = useInView({ threshold: 0.3 })
  return (
    <div ref={ref} className={`c5-hyp wide ${inView ? 'in' : ''}`}>
      <div className="c5-hyp-col si">
        <div className="c5-hyp-tag">Si KOF…</div>
        {HIPOTESIS.si.map((t, i) => (
          <div key={i} className="c5-hyp-item" style={{ '--d': `${i * 0.15}s` }}>
            {t}
          </div>
        ))}
      </div>
      <div className="c5-hyp-pipe" aria-hidden="true">
        <svg viewBox="0 0 60 200" preserveAspectRatio="none">
          <path d="M0 40 C30 40 30 100 60 100 M0 100 L60 100 M0 160 C30 160 30 100 60 100" className="c5-hyp-flow" />
        </svg>
        <span>entonces</span>
      </div>
      <div className="c5-hyp-col ent">
        <div className="c5-hyp-tag">…entonces</div>
        {HIPOTESIS.entonces.map((t, i) => (
          <div key={i} className="c5-hyp-item" style={{ '--d': `${0.6 + i * 0.15}s` }}>
            {t}
          </div>
        ))}
      </div>
    </div>
  )
}

/* ---------- 5.3 Objetivos 2030 ---------- */
function Objetivos() {
  return (
    <div className="c5-olp wide">
      {OLP.map((o, i) => (
        <Reveal key={o.n} delay={i * 0.07} className="c5-olp-card">
          <div className="c5-olp-top">
            <span className="c5-olp-n">{o.n}</span>
            <span className="c5-olp-est">{o.est}</span>
          </div>
          <h4>{o.obj}</h4>
          <small className="c5-olp-ind">{o.ind}</small>
          <div className="c5-olp-road">
            <div>
              <small>Base</small>
              <b>{o.base}</b>
            </div>
            <span className={`c5-olp-arrow ${o.down ? 'down' : 'up'}`} aria-hidden="true">
              <i />
            </span>
            <div className="meta">
              <small>Meta 2030</small>
              <b>{o.meta}</b>
            </div>
          </div>
        </Reveal>
      ))}
    </div>
  )
}

/* ---------- Semáforo ---------- */
function Light({ on, label }) {
  return (
    <span className="c5-light" role="img" aria-label={on ? `Semáforo: ${on}` : 'Semáforo sin evaluar'} title={label}>
      {LIGHTS.map((l) => (
        <i key={l} className={`${l} ${on === l ? 'on' : ''}`} />
      ))}
    </span>
  )
}

/* ---------- 5.4 KPI ---------- */
function KpiBoard({ sim, r }) {
  const live = {
    rev: { val: money(r.rev), sub: `${pct(r.revVar)} frente a 2026E` },
    margin: { val: `${num(sim.m, 1)}%`, sub: 'margen elegido en la calculadora' },
    vol: { val: num(r.vol, 1), sub: `${pct(sim.v)} frente a 2026E` },
    ppc: { val: num(r.ppc, 1), sub: r.ppc >= 73.95 ? 'alcanza la meta de 74.0' : 'por debajo de la meta de 74.0' },
  }
  return (
    <div className="c5-kpi wide">
      {PERSPECTIVAS.map((p, pi) => (
        <div key={p} className={`c5-kpi-col k${pi}`}>
          <div className="c5-kpi-persp">{p}</div>
          {KPI.filter((k) => k.p === p).map((k) => {
            const key = k.live === 'ppc' ? null : k.live
            const lit = key ? lightFor(key, sim, r) : k.baseLight || null
            const th = SEMAFORO[key || k.sem]
            return (
              <div key={k.kpi} className={`c5-kpi-card ${k.live ? 'live' : ''} ${k.hypo ? 'hypo' : ''}`}>
                <div className="c5-kpi-row">
                  <b>{k.kpi}</b>
                  {(th || k.live) && <Light on={lit} label={th ? `Verde: ${th.verde} · Amarillo: ${th.amarillo} · Rojo: ${th.rojo}` : undefined} />}
                </div>
                <div className="c5-kpi-nums">
                  <div>
                    <small>Base</small>
                    <span>{k.base}</span>
                  </div>
                  <div>
                    <small>Meta 2027</small>
                    <span className="meta">{k.meta}</span>
                  </div>
                </div>
                {k.live && (
                  <div className="c5-kpi-live">
                    <small>Tu simulación 2027</small>
                    <b>{live[k.live].val}</b>
                    <em>{live[k.live].sub}</em>
                  </div>
                )}
                {!k.live && k.baseLight && <div className="c5-kpi-note">Semáforo de la línea base (cálculo del equipo)</div>}
                {k.baseNote && <div className="c5-kpi-note">{k.baseNote}</div>}
                {k.hypo && <div className="c5-kpi-note hypo">Hipotético: KOF no publica esta medición.</div>}
                {th && (
                  <div className="c5-kpi-th">
                    <span className="verde">{th.verde}</span>
                    <span className="amarillo">{th.amarillo}</span>
                    <span className="rojo">{th.rojo}</span>
                  </div>
                )}
                <div className="c5-kpi-src">{k.fuente}</div>
              </div>
            )
          })}
        </div>
      ))}
    </div>
  )
}

/* ---------- 5.5 Calculadora ---------- */
function Slider({ id, label, value, min, max, step = 0.1, onChange, fmtVal }) {
  return (
    <label className="c5-slider" htmlFor={id}>
      <span className="c5-slider-top">
        <span>{label}</span>
        <b>{fmtVal(value)}</b>
      </span>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        onKeyDown={(e) => e.key.startsWith('Arrow') && e.stopPropagation()}
        style={{ '--fill': `${((value - min) / (max - min)) * 100}%` }}
      />
      <span className="c5-slider-scale">
        <span>{fmtVal(min)}</span>
        <span>{fmtVal(max)}</span>
      </span>
    </label>
  )
}

function Calculadora({ sim, setSim, r }) {
  const preset = ESCENARIOS.find((e) => e.v === sim.v && e.p === sim.p && e.m === sim.m)
  const fill = Math.max(0.06, Math.min(1, (r.ebitda - 45000) / (80000 - 45000)))
  const set = (k) => (val) => setSim((s) => ({ ...s, [k]: round1(val) }))
  return (
    <div className="c5-calc wide">
      <div className="c5-calc-head">
        <div>
          <div className="eyebrow">Simulador 2027 · cálculo del equipo</div>
          <h3>Prepara tu propio pronóstico</h3>
        </div>
        <div className="c5-presets" role="group" aria-label="Escenarios del documento">
          {ESCENARIOS.map((e) => (
            <button key={e.id} className={`c5-preset ${e.id} ${preset?.id === e.id ? 'on' : ''}`} onClick={() => (setSim({ v: e.v, p: e.p, m: e.m }), playClink())}>
              <Weather kind={e.weather} />
              {e.name}
            </button>
          ))}
        </div>
      </div>
      <div className="c5-calc-body">
        <div className="c5-calc-controls">
          <Slider id="c5-v" label="Variación de volumen" value={sim.v} min={-5} max={8} onChange={set('v')} fmtVal={(x) => pct(x)} />
          <Slider id="c5-p" label="Variación de precio y mezcla por caja" value={sim.p} min={-2} max={6} onChange={set('p')} fmtVal={(x) => pct(x)} />
          <Slider id="c5-m" label="Margen EBITDA ajustado" value={sim.m} min={15} max={24} onChange={set('m')} fmtVal={(x) => `${num(x, 1)}%`} />
          <div className="c5-formula">
            <div>
              <small>Ingresos 2027 = base 2026E × (1 + variación de volumen) × (1 + variación de precio y mezcla)</small>
              <code>
                309,834 × (1 {sim.v < 0 ? MINUS : '+'} {num(sim.v / 100, 3)}) × (1 {sim.p < 0 ? MINUS : '+'} {num(sim.p / 100, 3)}) = <b>{money(r.rev)}</b>
              </code>
            </div>
            <div>
              <small>EBITDA = ingresos × margen</small>
              <code>
                {money(r.rev)} × {num(sim.m / 100, 3)} = <b>{money(r.ebitda)}</b>
              </code>
            </div>
          </div>
        </div>
        <div className="c5-calc-out" aria-live="polite">
          <div className={`c5-calc-bottle ${preset ? preset.id : 'custom'}`}>
            <svg viewBox="0 0 120 260" aria-hidden="true">
              <defs>
                <clipPath id="c5-bottle-clip">
                  <path d="M48 8h24v34c0 14 26 30 26 64v128c0 10-8 18-18 18H40c-10 0-18-8-18-18V106c0-34 26-50 26-64z" />
                </clipPath>
              </defs>
              <rect x="44" y="0" width="32" height="12" rx="3" className="c5-cb-cap" />
              <g clipPath="url(#c5-bottle-clip)">
                <rect x="0" y="0" width="120" height="260" className="c5-cb-glass" />
                <rect x="0" y={260 - 240 * fill} width="120" height="260" className="c5-cb-liquid" />
                <rect x="0" y="130" width="120" height="44" className="c5-cb-label" />
              </g>
              <path d="M48 8h24v34c0 14 26 30 26 64v128c0 10-8 18-18 18H40c-10 0-18-8-18-18V106c0-34 26-50 26-64z" className="c5-cb-outline" />
              <text x="60" y="150" className="c5-cb-t1">
                EBITDA
              </text>
              <text x="60" y="166" className="c5-cb-t2">
                {pct(r.ebitdaVar)}
              </text>
            </svg>
            <div className="c5-calc-tag">
              {preset ? (
                <>
                  <Weather kind={preset.weather} /> Escenario {preset.name.toLowerCase()} del documento
                </>
              ) : (
                'Escenario personalizado (hipotético)'
              )}
            </div>
          </div>
          <div className="c5-calc-nums">
            <div>
              <small>Volumen 2027</small>
              <b>{num(r.vol, 1)}</b>
              <em>M cajas unidad</em>
            </div>
            <div>
              <small>Ingresos 2027</small>
              <b>{money(r.rev)}</b>
              <em className={r.revVar < 0 ? 'neg' : 'pos'}>Ps. M · {pct(r.revVar)} vs 2026E</em>
            </div>
            <div>
              <small>EBITDA 2027</small>
              <b>{money(r.ebitda)}</b>
              <em className={r.ebitdaVar < 0 ? 'neg' : 'pos'}>Ps. M · {pct(r.ebitdaVar)} vs 2026E</em>
            </div>
            <div>
              <small>Ingreso por caja unidad</small>
              <b>{num(r.ppc, 1)}</b>
              <em>Ps. por caja (base 72.2)</em>
            </div>
          </div>
          <div className="c5-calc-lights">
            {[
              ['rev', 'Crecimiento de ingresos'],
              ['margin', 'Margen EBITDA'],
              ['vol', 'Volumen total'],
            ].map(([k, l]) => (
              <div key={k}>
                <Light on={lightFor(k, sim, r)} />
                <small>{l}</small>
              </div>
            ))}
          </div>
        </div>
      </div>
      <p className="c5-calc-base muted">
        Base 2026E (estimación del equipo): ingresos de Ps. 309,834 M, volumen de 4,291.5 M de cajas unidad y margen de 19.9%, es decir, un EBITDA de Ps. 61,657 M. Semáforos con los umbrales del tablero de control (Tabla 6.4).
      </p>
    </div>
  )
}

/* ---------- 5.5 Tres botellas + Figura 5.1 ---------- */
function TresBotellas() {
  const [sel, setSel] = useState('real')
  const [ref, inView] = useInView({ threshold: 0.3 })
  const e = byId[sel]
  return (
    <div ref={ref} className={`c5-tres wide ${inView ? 'in' : ''}`}>
      <div className="c5-tres-row" role="tablist" aria-label="Escenarios 2027">
        {ESCENARIOS.map((x, i) => (
          <button
            key={x.id}
            role="tab"
            aria-selected={sel === x.id}
            className={`c5-tres-b ${x.id} ${sel === x.id ? 'on' : ''}`}
            style={{ '--lvl': `${(x.ebitdaN / 75000) * 100}%`, '--d': `${i * 0.2}s` }}
            onClick={() => (setSel(x.id), playBlip(0.8 + i * 0.2))}
          >
            <Weather kind={x.weather} />
            <span className="c5-tres-glass">
              <i />
              <b>{x.prob}%</b>
            </span>
            <strong>{x.name}</strong>
            <small>EBITDA Ps. {x.ebitda} M</small>
          </button>
        ))}
      </div>
      <div className={`c5-tres-detail ${e.id}`} key={e.id} role="tabpanel">
        <div className="c5-tres-stats">
          <div>
            <small>Volumen</small>
            <b>{pct(e.v)}</b>
          </div>
          <div>
            <small>Precio y mezcla</small>
            <b>{pct(e.p)}</b>
          </div>
          <div>
            <small>Ingresos</small>
            <b>Ps. {e.rev} M</b>
            <em>{e.revVar}</em>
          </div>
          <div>
            <small>Margen</small>
            <b>{num(e.m, 1)}%</b>
          </div>
          <div>
            <small>EBITDA</small>
            <b>Ps. {e.ebitda} M</b>
            <em>{e.ebitdaVar}</em>
          </div>
          <div>
            <small>Probabilidad (juicio del equipo)</small>
            <b>{e.prob}%</b>
          </div>
        </div>
        <p>
          <b>Escenario {e.name.toLowerCase()}.</b> {e.text}
        </p>
      </div>
    </div>
  )
}

function Fig51() {
  const [ref, inView] = useInView({ threshold: 0.3 })
  const W = 520
  const H = 300
  const zero = 170
  const k = 9
  return (
    <figure className="c5-fig wide">
      <figcaption className="doc-caption">Figura 5.1. Variación de ingresos y EBITDA de 2027 frente a la base de 2026E, por escenario</figcaption>
      <svg ref={ref} viewBox={`0 0 ${W} ${H}`} className={inView ? 'in' : ''} role="img" aria-label="Variación de ingresos y EBITDA por escenario: pésimo −0.5% y −7.5%, real +5.1% y +5.6%, óptimo +7.6% y +13.6%">
        {[-10, -5, 0, 5, 10, 15].map((t) => (
          <g key={t}>
            <line x1="50" x2={W - 10} y1={zero - t * k} y2={zero - t * k} className={t === 0 ? 'c5-fig-zero' : 'c5-fig-grid'} />
            <text x="42" y={zero - t * k + 4} className="c5-fig-tick">
              {t > 0 ? '+' : t < 0 ? MINUS : ''}
              {Math.abs(t)}%
            </text>
          </g>
        ))}
        {ESCENARIOS.map((e, i) => {
          const gx = 90 + i * 150
          return (
            <g key={e.id} className={`c5-fig-g ${e.id}`}>
              {[
                ['rev', e.rv],
                ['ebitda', e.ev],
              ].map(([kind, v], j) => {
                const h = Math.abs(v) * k
                const y = v >= 0 ? zero - h : zero
                return (
                  <g key={kind} style={{ '--d': `${i * 0.2 + j * 0.1}s` }}>
                    <rect x={gx + j * 50} y={y} width="42" height={h} rx="6" className={`c5-fig-bar ${kind}`} style={{ transformOrigin: `0 ${zero}px` }} />
                    <text x={gx + j * 50 + 21} y={v >= 0 ? y - 6 : y + h + 14} className="c5-fig-val">
                      {pct(v)}
                    </text>
                  </g>
                )
              })}
              <text x={gx + 46} y={H - 6} className="c5-fig-name">
                {e.name}
              </text>
            </g>
          )
        })}
      </svg>
      <div className="c5-fig-legend">
        <span>
          <i className="rev" />
          Variación de ingresos
        </span>
        <span>
          <i className="ebitda" />
          Variación de EBITDA
        </span>
      </div>
      <div className="doc-source">Fuente: elaboración propia con base en la Tabla 5.4.</div>
    </figure>
  )
}

function ValorEsperado() {
  const er = ESCENARIOS.reduce((a, e) => a + (e.prob / 100) * e.revN, 0)
  const ee = ESCENARIOS.reduce((a, e) => a + (e.prob / 100) * e.ebitdaN, 0)
  return (
    <div className="c5-ev wide">
      <div className="c5-ev-bar" aria-label="Probabilidades: pésimo 25%, real 55%, óptimo 20%">
        {ESCENARIOS.map((e) => (
          <span key={e.id} className={e.id} style={{ flexBasis: `${e.prob}%` }}>
            {e.name} {e.prob}%
          </span>
        ))}
      </div>
      <div className="c5-ev-grid">
        <div>
          <small>Ingresos esperados 2027</small>
          <b>
            ≈ Ps. <CountUp value={322800} /> M
          </b>
          <code>0.25 × 308,238 + 0.55 × 325,519 + 0.20 × 333,505 = {num(er, 1)}</code>
        </div>
        <div>
          <small>EBITDA esperado 2027</small>
          <b>
            ≈ Ps. <CountUp value={64100} /> M
          </b>
          <code>0.25 × 57,024 + 0.55 × 65,104 + 0.20 × 70,036 = {num(ee, 1)}</code>
        </div>
      </div>
      <p className="c5-small muted">Cálculo del equipo: ponderación de los tres escenarios con las probabilidades asignadas (juicio del equipo).</p>
    </div>
  )
}

/* ---------- 5.6 Alertas ---------- */
function Alertas() {
  const [f, setF] = useState(null)
  return (
    <div className="c5-alert wide">
      <div className="c5-alert-filter" role="group" aria-label="Filtrar por escenario">
        <button className={`btn ${f === null ? '' : 'ghost'}`} onClick={() => setF(null)}>
          Todas
        </button>
        {ESCENARIOS.map((e) => (
          <button key={e.id} className={`btn ${f === e.id ? '' : 'ghost'}`} onClick={() => (setF(e.id), playBlip())}>
            Hacia {e.name.toLowerCase()}
          </button>
        ))}
      </div>
      <div className="c5-alert-list">
        {ALERTAS.map((a, i) => {
          const dim = f && !a.hacia.includes(f)
          return (
            <Reveal key={a.s} delay={i * 0.06} className={`c5-alert-card ${dim ? 'dim' : ''}`}>
              <span className="c5-radar" aria-hidden="true">
                <i />
              </span>
              <div className="c5-alert-txt">
                <b>{a.s}</b>
                <span className="c5-alert-u">{a.u}</span>
              </div>
              <div className="c5-alert-to">
                {a.hacia.map((h) => (
                  <span key={h} className={`c5-chip ${h}`}>
                    <Weather kind={byId[h].weather} />
                    {byId[h].name}
                  </span>
                ))}
              </div>
            </Reveal>
          )
        })}
      </div>
    </div>
  )
}

export default function Cap5() {
  const [sim, setSim] = useState({ v: 2.5, p: 2.5, m: 20.0 })
  const r = compute(sim)
  return (
    <Chapter meta={meta}>
      <Section id="c5-premisas" num="5.1" title="Premisas del entorno" kicker="El clima de partida">
        <p className="lead">{INTRO}</p>
        <p>
          Las premisas son los supuestos que damos por ciertos y sobre los que se calcula todo lo demás. Se toman de los hechos ya verificados en los capítulos anteriores y de la inflación más reciente publicada por el INEGI. <b>Toca cada premisa</b> para ver su dato y cómo se usa.
        </p>
        <Premisas />
        <ReadMore label="Ver la Tabla 5.1 completa">
          <DocTable caption="Tabla 5.1. Premisas del entorno para los escenarios de 2027" columns={['Premisa', 'Dato de partida', 'Cómo se usa']} rows={PREMISAS.map((x) => [x.k, x.dato, x.uso])} source={PREMISAS_FUENTE} />
        </ReadMore>
      </Section>

      <Section id="c5-hipotesis" num="5.2" title="Hipótesis estratégica" kicker="La receta del pronóstico">
        <blockquote className="c5-quote">{HIPOTESIS.texto}</blockquote>
        <Hipotesis />
        <p>{HIPOTESIS.apoyo}</p>
        <div className="c5-pills">
          <span>
            EFE <b>3.09</b>
          </span>
          <span>
            EFI <b>2.71</b>
          </span>
          <span>
            PEYEA <b>(1.1, 0.5)</b> agresiva cerca del origen
          </span>
        </div>
      </Section>

      <Section id="c5-objetivos" num="5.3" title="Objetivos a largo plazo (2030)" kicker="Hacia dónde va la botella">
        <p>Cada objetivo se redactó con criterio medible, con indicador, línea base y meta. Las metas son propuestas del equipo y no compromisos de KOF.</p>
        <Objetivos />
        <DocTable
          caption="Tabla 5.2. Objetivos a largo plazo de la propuesta estratégica para KOF"
          columns={['N.º', 'Objetivo', 'Estrategia', 'Indicador', 'Base', 'Meta 2030']}
          rows={OLP.map((o) => [o.n, o.obj, o.est, o.ind, o.base, o.meta])}
          source={OLP_FUENTE}
          compact
        />
      </Section>

      <Section id="c5-kpi" num="5.4" title="Objetivos anuales y KPI 2027" kicker="El tablero de la temporada">
        <p>Los KPI se ordenaron en cuatro perspectivas, siguiendo la lógica del cuadro de mando integral solo para organizar y comunicar los indicadores (Kaplan y Norton, 1992).</p>
        <Callout variant="nota" title="Semáforos vivos">
          Los KPI de ingresos, margen y volumen se encienden según el escenario que armes en la calculadora de la sección 5.5 (empieza en el escenario real). Los umbrales verde, amarillo y rojo son la propuesta del equipo para el tablero de control (Tabla 6.4 del Capítulo VI).
        </Callout>
        <KpiBoard sim={sim} r={r} />
        <DocTable caption="Tabla 5.3. Objetivos anuales y KPI para 2027" columns={['Perspectiva', 'KPI', 'Base', 'Meta 2027', 'Fuente de medición']} rows={KPI.map((k) => [k.p, k.kpi, k.base, k.meta, k.fuente])} source={KPI_FUENTE} compact />
      </Section>

      <Section id="c5-escenarios" num="5.5" title="Escenarios para 2027" kicker="El pronóstico" wide>
        <p>
          La guía pide tres escenarios, que se calcularon con variaciones de volumen y de ingreso por caja unidad frente a la base estimada de 2026 (ingresos de Ps. 309,834 M, volumen de 4,291.5 M de cajas unidad y margen de 19.9%, es decir, un EBITDA de Ps. 61,657 M). Las fórmulas son: ingresos 2027 = base × (1 + variación de volumen) × (1 + variación de precio y mezcla), y EBITDA = ingresos × margen. Todos son cálculos del equipo.
        </p>
        <Calculadora sim={sim} setSim={setSim} r={r} />
        <Sub>Tres botellas para 2027</Sub>
        <p>Cada botella se llena según su EBITDA y muestra la probabilidad que le asignó el equipo. Toca una para leer su historia.</p>
        <TresBotellas />
        <DocTable
          caption="Tabla 5.4. Escenarios real, óptimo y pésimo para 2027"
          columns={['Variable', 'Pésimo', 'Real', 'Óptimo']}
          numeric={[1, 2, 3]}
          rows={[
            ['Volumen frente a 2026E', ...ESCENARIOS.map((e) => pct(e.v))],
            ['Precio y mezcla por caja', ...ESCENARIOS.map((e) => pct(e.p))],
            ['Volumen 2027 (M cajas unidad)', ...ESCENARIOS.map((e) => e.vol)],
            ['Ingresos 2027 (Ps. M)', ...ESCENARIOS.map((e) => e.rev)],
            ['Variación de ingresos frente a 2026E', ...ESCENARIOS.map((e) => e.revVar)],
            ['Margen EBITDA ajustado', ...ESCENARIOS.map((e) => `${num(e.m, 1)}%`)],
            ['EBITDA 2027 (Ps. M)', ...ESCENARIOS.map((e) => e.ebitda)],
            ['Variación de EBITDA frente a 2026E', ...ESCENARIOS.map((e) => e.ebitdaVar)],
            ['Probabilidad asignada (juicio del equipo)', ...ESCENARIOS.map((e) => `${e.prob}%`)],
          ]}
          highlight={[3, 6]}
          source="Fuente: elaboración propia con base en Coca-Cola FEMSA (2026a, 2026c). Las probabilidades son juicio del equipo."
        />
        <Fig51 />
        <ReadMore label="Ver la Figura 5.1 original del documento">
          <Figure src="./media/fig-5-1-escenarios.png" caption="Figura 5.1. Variación de ingresos y EBITDA de 2027 frente a la base de 2026E, por escenario" source="Fuente: elaboración propia con base en la Tabla 5.4." />
        </ReadMore>
        <Sub>Valor esperado</Sub>
        <ValorEsperado />
        <p>{VALOR_ESPERADO}</p>
        <Callout variant="alerta" title="La asimetría">
          La caída de margen del escenario pésimo (−1.5 puntos frente al real) pesa más que la mejora del óptimo (+1.0 punto): por eso se prioriza proteger el margen (FA1) sobre la expansión (FO2).
        </Callout>
      </Section>

      <Section id="c5-alertas" num="5.6" title="Señales de alerta de cada escenario" kicker="El radar">
        <p>Para saber hacia cuál escenario se mueve KOF, se vigilan las señales de la tabla siguiente con los reportes trimestrales de la empresa.</p>
        <Alertas />
        <DocTable caption="Tabla 5.5. Señales de alerta y umbrales sugeridos" columns={['Señal que se vigila', 'Hacia el escenario', 'Umbral sugerido']} rows={ALERTAS.map((a) => [a.s, a.label, a.u])} source="Fuente: elaboración propia." compact />
      </Section>

      <Section id="c5-conclusion" num="5.7" title="Conclusión del capítulo" kicker="El pronóstico en una frase">
        <div className="c5-concl wide">
          {[
            [6, 'objetivos a 2030'],
            [9, 'KPI para 2027'],
            [3, 'escenarios con probabilidades'],
          ].map(([n, l], i) => (
            <Reveal key={l} delay={i * 0.1} className="c5-concl-cap">
              <b>
                <CountUp value={n} duration={1} />
              </b>
              <span>{l}</span>
            </Reveal>
          ))}
        </div>
        <p>{CONCLUSION}</p>
        <BubbleList
          items={[
            <>
              Escenario real: ingresos de <b>Ps. 325,519 M</b> y EBITDA de <b>Ps. 65,104 M</b>.
            </>,
            'El riesgo está más del lado del margen que del volumen.',
            'Son proyecciones del equipo y la base del plan de implementación del Capítulo VI.',
          ]}
        />
      </Section>
    </Chapter>
  )
}
