import { useState } from 'react'
import { useInView, CountUp, FlipCard, Reveal } from '../../core/ui.jsx'
import { playBlip } from '../../core/sound.js'
import Bottle from '../../core/Bottle.jsx'

const f2 = (n) => n.toFixed(2)
const sum = (arr) => Math.round(arr.reduce((a, b) => a + b, 0) * 100) / 100

/** Crimped bottle-cap outline (corcholata). */
function capPath(cx, cy, r, teeth = 21, depth = 0.1) {
  const pts = []
  for (let i = 0; i < teeth * 2; i++) {
    const a = (i * Math.PI) / teeth
    const rr = i % 2 ? r * (1 - depth) : r
    pts.push(`${(cx + rr * Math.cos(a)).toFixed(2)},${(cy + rr * Math.sin(a)).toFixed(2)}`)
  }
  return `M${pts.join(' L')} Z`
}

export function CapIcon({ children, className = '', size = 56 }) {
  return (
    <span className={`c3-capicon ${className}`} style={{ width: size, height: size }}>
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <path d={capPath(50, 50, 48, 21, 0.1)} />
        <circle cx="50" cy="50" r="35" />
      </svg>
      <b>{children}</b>
    </span>
  )
}

/* ------------------------------------------------------------------ */
/* Gauge (EFE / EFI)                                                   */
/* ------------------------------------------------------------------ */
const G = { cx: 130, cy: 132, r: 100, max: 4 }
const gpt = (v, r = G.r) => {
  const t = Math.PI * (1 - v / G.max)
  return [G.cx + r * Math.cos(t), G.cy - r * Math.sin(t)]
}
const garc = (a, b, r = G.r) => {
  const [x1, y1] = gpt(a, r)
  const [x2, y2] = gpt(b, r)
  return `M${x1.toFixed(2)},${y1.toFixed(2)} A${r},${r} 0 0 1 ${x2.toFixed(2)},${y2.toFixed(2)}`
}

export function Gauge({ code, label, value, segments, detailed, focus, onFocus }) {
  const [ref, inView] = useInView({ threshold: 0.35 })
  const deg = ((inView ? value : 0) / G.max) * 180 - 90
  const starts = segments.map((_, i) => segments.slice(0, i).reduce((a, s) => a + s.s, 0))
  return (
    <div ref={ref} className={`c3-gauge ${inView ? 'in' : ''} ${detailed ? 'detailed' : ''}`}>
      <svg viewBox="0 0 260 178" role="img" aria-label={`${label}: ${f2(value)} de 4.00; promedio de referencia 2.50`}>
        <path d={garc(0, G.max)} className="c3-g-track" />
        <path d={garc(0, 1)} className="c3-g-below" />
        {detailed ? (
          segments.map((s, i) => {
            const a = starts[i]
            return (
              <path
                key={s.k}
                d={garc(a + 0.012, a + s.s - 0.012)}
                className={`c3-g-seg g${s.g} ${focus === s.k ? 'focus' : ''} ${focus && focus !== s.k ? 'dim' : ''}`}
                style={{ '--d': `${i * 0.07}s` }}
                onClick={() => onFocus?.(s.k)}
              >
                <title>{`${s.k}: ${f2(s.w)} × ${s.r} = ${f2(s.s)}`}</title>
              </path>
            )
          })
        ) : (
          <path d={garc(0, value)} className="c3-g-fill" pathLength="1" />
        )}
        {[0, 1, 2, 3, 4].map((t) => {
          const [x1, y1] = gpt(t, G.r - 16)
          const [x2, y2] = gpt(t, G.r - 26)
          const [lx, ly] = gpt(t, G.r - 40)
          return (
            <g key={t} className="c3-g-tick">
              <line x1={x1} y1={y1} x2={x2} y2={y2} />
              <text x={lx} y={ly + 4} textAnchor="middle">
                {t.toFixed(1)}
              </text>
            </g>
          )
        })}
        {(() => {
          const [x1, y1] = gpt(2.5, G.r + 14)
          const [x2, y2] = gpt(2.5, G.r - 14)
          const [lx, ly] = gpt(2.5, G.r + 24)
          return (
            <g className="c3-g-ref">
              <line x1={x1} y1={y1} x2={x2} y2={y2} />
              <text x={lx} y={ly} textAnchor="middle">
                2.50
              </text>
            </g>
          )
        })()}
        <g className="c3-g-needle" style={{ transform: `rotate(${deg}deg)` }}>
          <path d={`M${G.cx - 5},${G.cy} L${G.cx},${G.cy - G.r + 10} L${G.cx + 5},${G.cy} Z`} />
        </g>
        <path d={capPath(G.cx, G.cy, 30)} className="c3-g-cap" />
        <circle cx={G.cx} cy={G.cy} r="22" className="c3-g-cap-in" />
        <text x={G.cx} y={G.cy + 5} textAnchor="middle" className="c3-g-code">
          {code}
        </text>
      </svg>
      <div className="c3-gauge-read">
        <span className="big-number">
          <CountUp value={value} decimals={2} />
        </span>
        <span className="c3-gauge-label">{label}</span>
        <small className="muted">
          {value >= 2.5 ? '+' : '−'}
          {f2(Math.abs(value - 2.5))} vs. promedio 2.50
        </small>
      </div>
    </div>
  )
}

function Caps({ n, of = 4, className = '' }) {
  return (
    <span className={`c3-caps ${className}`} aria-label={`Calificación ${n} de ${of}`}>
      {Array.from({ length: of }).map((_, i) => (
        <i key={i} className={i < n ? 'on' : ''} />
      ))}
    </span>
  )
}

const flat = (m) => m.groups.flatMap((g, gi) => g.factors.map((f) => ({ ...f, g: gi })))

/** EFE + EFI dials with toggle to see each weighted factor. */
export function MatrixLab({ efe, efi }) {
  const [detailed, setDetailed] = useState(false)
  const [which, setWhich] = useState('EFE')
  const [open, setOpen] = useState(null)
  const m = which === 'EFE' ? efe : efi
  const segE = flat(efe)
  const segI = flat(efi)
  const focus = (k) => {
    setDetailed(true)
    setWhich(k[0] === 'O' || k[0] === 'A' ? 'EFE' : 'EFI')
    setOpen(k)
    playBlip(1.2)
  }
  return (
    <div className="c3-lab wide">
      <div className="c3-lab-top">
        <div className="c3-switch" role="group" aria-label="Modo de los relojes">
          <button className={!detailed ? 'active' : ''} aria-pressed={!detailed} onClick={() => (setDetailed(false), setOpen(null), playBlip(0.9))}>
            Total
          </button>
          <button className={detailed ? 'active' : ''} aria-pressed={detailed} onClick={() => (setDetailed(true), playBlip(1.1))}>
            Ver cada factor ponderado
          </button>
        </div>
        <span className="muted c3-lab-hint">{detailed ? 'Cada tramo del arco es un factor (peso × calificación). Toca un tramo o una fila.' : 'Escala de 1.00 a 4.00; promedio de referencia 2.50 (David y David, 2017).'}</span>
      </div>
      <div className="c3-gauges">
        <Gauge code="EFE" label="Matriz EFE · factores externos" value={efe.total} segments={segE} detailed={detailed} focus={open} onFocus={focus} />
        <Gauge code="EFI" label="Matriz EFI · factores internos" value={efi.total} segments={segI} detailed={detailed} focus={open} onFocus={focus} />
      </div>
      {detailed && (
        <div className="c3-legend">
          <span className="g0">Oportunidades / Fortalezas</span>
          <span className="g1">Amenazas / Debilidades</span>
        </div>
      )}
      <div className="c3-factors">
        <div className="c3-switch small" role="tablist" aria-label="Matriz">
          {['EFE', 'EFI'].map((k) => (
            <button key={k} role="tab" aria-selected={which === k} className={which === k ? 'active' : ''} onClick={() => (setWhich(k), setOpen(null), playBlip(k === 'EFE' ? 1 : 1.15))}>
              {k === 'EFE' ? 'Tabla 3.2 · EFE' : 'Tabla 3.3 · EFI'}
            </button>
          ))}
        </div>
        {m.groups.map((g, gi) => (
          <div key={g.name} className={`c3-fgroup g${gi}`}>
            <div className="c3-fgroup-head">
              <b>{g.name}</b>
              <span>
                peso {f2(g.w)} · puntuación <b>{f2(g.s)}</b>
              </span>
            </div>
            {g.factors.map((f) => (
              <div key={f.k} className={`c3-frow ${open === f.k ? 'open' : ''}`}>
                <button onClick={() => (setOpen(open === f.k ? null : f.k), playBlip(1 + f.s))} aria-expanded={open === f.k}>
                  <span className="c3-fkey">{f.k}</span>
                  <span className="c3-fname">{f.f}</span>
                  <span className="c3-fcalc">
                    {f2(f.w)} × {f.r} = <b>{f2(f.s)}</b>
                  </span>
                  <span className="c3-fbar">
                    <i style={{ width: `${(f.s / 0.6) * 100}%` }} />
                  </span>
                  <Caps n={f.r} />
                </button>
                {open === f.k && (
                  <div className="c3-fjust">
                    <p>{f.just}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        ))}
        <div className="c3-ftotal">
          <span>TOTAL MATRIZ {which}</span>
          <span>peso 1.00</span>
          <b>{f2(m.total)}</b>
        </div>
      </div>
    </div>
  )
}

/** Share of the maximum possible score (oportunidades vs amenazas). */
export function Aprovechamiento({ items }) {
  const [ref, inView] = useInView({ threshold: 0.4 })
  return (
    <div ref={ref} className={`c3-aprov wide ${inView ? 'in' : ''}`}>
      {items.map((it) => (
        <div key={it.t} className={`c3-aprov-item ${it.c}`}>
          <div className="c3-aprov-bottle">
            <Bottle level={inView ? it.pct / 100 : 0} showCap={false} stroke="var(--text)" glass="var(--surface-2)" strokeWidth={3} />
          </div>
          <div>
            <span className="eyebrow">{it.t}</span>
            <div className="big-number">
              <CountUp value={it.pct} decimals={1} suffix="%" />
            </div>
            <p>
              {it.got} de un máximo posible de {it.max} ({it.formula})
            </p>
            {it.note && <small className="muted">{it.note}</small>}
          </div>
        </div>
      ))}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* FODA                                                               */
/* ------------------------------------------------------------------ */
export function FodaQuadrants({ quads }) {
  return (
    <div className="c3-foda wide">
      <span className="c3-axis top">Interno</span>
      <span className="c3-axis bottom">Externo</span>
      <span className="c3-axis left">Positivo</span>
      <span className="c3-axis right">Negativo</span>
      <div className="c3-foda-grid">
        {quads.map((q, i) => (
          <Reveal key={q.k} delay={i * 0.08}>
            <FlipCard
              height={390}
              className={`c3-fq q-${q.k}`}
              front={
                <>
                  <span className="c3-fq-letter" aria-hidden="true">
                    {q.k}
                  </span>
                  <span className="c3-fq-axis">{q.axis}</span>
                  <span className="c3-fq-name">{q.name}</span>
                  <span className="c3-fq-count">
                    <b>{q.items.length}</b> factores
                  </span>
                  <small>Toca para destapar</small>
                </>
              }
              back={
                <>
                  <span className="c3-fq-backhead">
                    {q.k} · {q.name}
                  </span>
                  {q.items.map((it, j) => (
                    <span key={j} className="c3-fq-item">
                      <b>
                        {q.k}
                        {j + 1}
                      </b>
                      {it.t}
                    </span>
                  ))}
                </>
              }
            />
          </Reveal>
        ))}
      </div>
      <div className="c3-foda-center" aria-hidden="true">
        <CapIcon size={92}>FODA</CapIcon>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* MPC head-to-head                                                    */
/* ------------------------------------------------------------------ */
export function HeadToHead({ rows }) {
  const rivals = [
    { k: 'arca', n: 'Arca Continental' },
    { k: 'gepp', n: 'GEPP' },
  ]
  const [rv, setRv] = useState('arca')
  const tot = (k) => sum(rows.map((r) => r.w * r[k]))
  const T = { kof: tot('kof'), arca: tot('arca'), gepp: tot('gepp') }
  const rival = rivals.find((r) => r.k === rv)
  const diff = sum([T.kof, -T[rv]])
  const [ref, inView] = useInView({ threshold: 0.25 })
  const wins = rows.filter((r) => r.kof > r[rv]).length
  const ties = rows.filter((r) => r.kof === r[rv]).length
  return (
    <div ref={ref} className={`c3-h2h wide ${inView ? 'in' : ''}`}>
      <div className="c3-podium">
        {[
          { k: 'kof', n: 'Coca-Cola FEMSA (KOF)' },
          ...rivals,
        ].map((c) => (
          <button key={c.k} className={`c3-pod ${c.k} ${c.k === 'kof' || c.k === rv ? 'sel' : ''}`} onClick={() => c.k !== 'kof' && (setRv(c.k), playBlip(1.2))} disabled={c.k === 'kof'} aria-pressed={c.k === rv}>
            <Bottle level={inView ? T[c.k] / 4 : 0} showCap stroke={c.k === 'kof' ? 'var(--red)' : 'var(--text)'} glass="var(--surface-2)" strokeWidth={3} label={c.k === 'kof' ? 'KOF' : c.k === 'arca' ? 'ARCA' : 'GEPP'} />
            <b>{f2(T[c.k])}</b>
            <span>{c.n}</span>
          </button>
        ))}
      </div>
      <div className="c3-h2h-head">
        <div className="c3-h2h-side kof">
          <span className="eyebrow">Local</span>
          <b>KOF</b>
          <span className="big-number">{f2(T.kof)}</span>
        </div>
        <div className="c3-h2h-vs">
          <span>VS</span>
          <small>
            Diferencia: <b>{f2(diff)}</b>
            {rv === 'gepp' && <em> (cálculo del equipo)</em>}
          </small>
          <div className="c3-switch small" role="group" aria-label="Elegir competidor">
            {rivals.map((r) => (
              <button key={r.k} className={rv === r.k ? 'active' : ''} aria-pressed={rv === r.k} onClick={() => (setRv(r.k), playBlip(1.2))}>
                {r.n}
              </button>
            ))}
          </div>
        </div>
        <div className="c3-h2h-side rival">
          <span className="eyebrow">Visitante</span>
          <b>{rival.n}</b>
          <span className="big-number">{f2(T[rv])}</span>
        </div>
      </div>
      <ol className="c3-h2h-rows">
        {rows.map((r, i) => {
          const a = r.w * r.kof
          const b = r.w * r[rv]
          const res = r.kof > r[rv] ? 'win' : r.kof < r[rv] ? 'lose' : 'tie'
          return (
            <li key={r.f} className={res} style={{ '--d': `${i * 0.06}s` }}>
              <span className="c3-h2h-bar left">
                <i style={{ width: `${(a / 0.68) * 100}%` }} />
                <em>
                  {r.kof} ({f2(a)})
                </em>
              </span>
              <span className="c3-h2h-f">
                <b>{r.f}</b>
                <small>peso {f2(r.w)}</small>
              </span>
              <span className="c3-h2h-bar right">
                <i style={{ width: `${(b / 0.68) * 100}%` }} />
                <em>
                  {r[rv]} ({f2(b)})
                </em>
              </span>
            </li>
          )
        })}
      </ol>
      <p className="c3-h2h-sum muted">
        Frente a {rival.n}: KOF supera en {wins} factor{wins === 1 ? '' : 'es'}, empata en {ties} y queda abajo en {rows.length - wins - ties} (conteo del equipo a partir de la Tabla 3.4).
      </p>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* PESTEL bottle labels                                                */
/* ------------------------------------------------------------------ */
const balance = (d) => (d.opp === 0 ? { k: 'bad', t: 'Solo amenazas' } : d.ame > d.opp ? { k: 'mix', t: 'Predominan amenazas' } : { k: 'ok', t: 'Predominan oportunidades' })
const LIQ = { bad: 'var(--cola)', mix: 'var(--caramel)', ok: '#1e7a4a' }
const isOpp = (f) => f.clasificacion === 'Oportunidad'

export function PestelBottles({ items, extras }) {
  const [i, setI] = useState(0)
  const it = items[i]
  const b = balance(it)
  return (
    <div className="c3-pestel wide">
      <div className="c3-pestel-shelf" role="tablist" aria-label="Dimensiones PESTEL">
        {items.map((p, j) => {
          const pb = balance(p)
          return (
            <button key={p.name} role="tab" aria-selected={i === j} className={`c3-pb ${i === j ? 'active' : ''} ${pb.k}`} onClick={() => (setI(j), playBlip(1 + j * 0.07))}>
              <Bottle level={0.3 + (p.total / 33) * 0.55} showCap stroke="var(--text)" glass="var(--surface-2)" strokeWidth={3} liquid={LIQ[pb.k]} bubbles={i === j} label={p.name.slice(0, 1)} />
              <span className="c3-pb-name">{p.name}</span>
              <span className="c3-pb-cls">{pb.t}</span>
            </button>
          )
        })}
        <span className="c3-shelf-board" aria-hidden="true" />
      </div>
      <div className="c3-pestel-panel label-card" role="tabpanel" key={i}>
        <span className="label-tag">
          3.4.{i + 1} Factores {it.name.toLowerCase().replace(/o$/, 'os').replace(/l$/, 'les')}
        </span>
        <div className="c3-pp-grid">
          <div>
            <span className="eyebrow">Oportunidades</span>
            <p>
              {it.opp} puntos · {it.factores.filter(isOpp).length} factores
            </p>
          </div>
          <div>
            <span className="eyebrow">Amenazas</span>
            <p>
              {it.ame} puntos · {it.factores.filter((f) => !isOpp(f)).length} factores
            </p>
          </div>
          <div>
            <span className="eyebrow">Balance ({it.total} puntos)</span>
            <p>
              <span className={`c3-cls ${b.k}`}>{b.t}</span>
            </p>
          </div>
        </div>
        <ul className="c3-pp-factors">
          {it.factores.map((f) => (
            <li key={f.codigo} className={isOpp(f) ? 'opp' : 'ame'}>
              <b>{f.codigo}</b> {f.factor} <span>{f.total} pts</span>
            </li>
          ))}
        </ul>
        {extras[i]?.length > 0 && (
          <div className="c3-pp-data">
            {extras[i].map((d) => (
              <div key={d.l} className="c3-pp-datum">
                <b>{d.v}</b>
                <span>{d.l}</span>
              </div>
            ))}
          </div>
        )}
        {it.text.map((t, j) => (
          <p key={j}>{t}</p>
        ))}
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* PESTEL matrix (Tabla 3.5): summary, factor cards, stacked chart     */
/* ------------------------------------------------------------------ */
export function PestelSummary({ factores }) {
  const [ref, inView] = useInView({ threshold: 0.4 })
  const opp = factores.filter(isOpp)
  const ame = factores.filter((f) => !isOpp(f))
  const pOpp = opp.reduce((a, f) => a + f.total, 0)
  const pAme = ame.reduce((a, f) => a + f.total, 0)
  const tiles = [
    { v: factores.length, l: 'factores evaluados', k: '' },
    { v: opp.length, l: 'oportunidades', k: 'opp' },
    { v: ame.length, l: 'amenazas', k: 'ame' },
  ]
  return (
    <div ref={ref} className={`c3-psum wide ${inView ? 'in' : ''}`}>
      {tiles.map((t, i) => (
        <Reveal key={t.l} delay={i * 0.08} className={`c3-psum-tile ${t.k}`}>
          <b>
            <CountUp value={t.v} />
          </b>
          <span>{t.l}</span>
        </Reveal>
      ))}
      <Reveal delay={0.24} className="c3-psum-tile vs">
        <div className="c3-psum-vs">
          <b className="opp">
            <CountUp value={pOpp} />
          </b>
          <span>contra</span>
          <b className="ame">
            <CountUp value={pAme} />
          </b>
        </div>
        <div className="c3-psum-bar" aria-hidden="true">
          <i className="opp" style={{ width: inView ? `${(pOpp / (pOpp + pAme)) * 100}%` : 0 }} />
          <i className="ame" style={{ width: inView ? `${(pAme / (pOpp + pAme)) * 100}%` : 0 }} />
        </div>
        <span>
          puntos de oportunidad y de amenaza (total {pOpp + pAme})
        </span>
      </Reveal>
    </div>
  )
}

const FILTERS = [
  { k: 'all', t: 'Todas' },
  { k: 'opp', t: 'Oportunidades' },
  { k: 'ame', t: 'Amenazas' },
]

/** 3 × 3 grid: columns = tiempo, rows = impacto; filled cells = total. */
function ScoreGrid({ tiempo, impacto }) {
  return (
    <span className="c3-pf-grid" aria-hidden="true">
      {[3, 2, 1].flatMap((r) => [1, 2, 3].map((c) => <i key={`${r}${c}`} className={c <= tiempo && r <= impacto ? 'on' : ''} />))}
    </span>
  )
}

export function PestelMatrix({ caption, dims }) {
  const [flt, setFlt] = useState('all')
  const keep = (f) => flt === 'all' || (flt === 'opp') === isOpp(f)
  const shown = dims.reduce((a, d) => a + d.factores.filter(keep).length, 0)
  return (
    <div className="c3-pm wide">
      <div className="c3-pm-top">
        <div className="doc-caption">{caption}</div>
        <div className="c3-switch" role="group" aria-label="Filtrar factores PESTEL">
          {FILTERS.map((f) => (
            <button key={f.k} className={flt === f.k ? 'active' : ''} aria-pressed={flt === f.k} onClick={() => (setFlt(f.k), playBlip(f.k === 'opp' ? 1.2 : f.k === 'ame' ? 0.9 : 1))}>
              {f.t}
            </button>
          ))}
        </div>
        <span className="muted c3-pm-count" aria-live="polite">
          {shown} de 24 factores · tiempo × impacto, máximo 9 puntos
        </span>
      </div>
      {dims.map((d, i) => {
        const list = d.factores.filter(keep)
        return (
          <Reveal key={d.name} delay={i * 0.05} className="c3-pm-group">
            <header>
              <span className="c3-pm-letter">{d.name[0]}</span>
              <h4>{d.name}</h4>
              <span className="c3-pm-pts">
                <b className="opp">{d.opp}</b> oportunidad · <b className="ame">{d.ame}</b> amenaza
              </span>
            </header>
            <div className="c3-pm-cards" key={flt}>
              {list.length === 0 && <p className="muted c3-pm-empty">Esta dimensión no tiene factores clasificados como oportunidad.</p>}
              {list.map((f) => (
                <article key={f.codigo} className={`c3-pf ${isOpp(f) ? 'opp' : 'ame'} ${f.total === 9 ? 'max' : ''}`}>
                  <div className="c3-pf-head">
                    <span className="c3-pf-code">{f.codigo}</span>
                    <span className="c3-pf-cls">{f.clasificacion}</span>
                  </div>
                  <h5>{f.factor}</h5>
                  <dl>
                    <div>
                      <dt>Tiempo</dt>
                      <dd>
                        {f.tiempo} ({f.tiempo_valor})
                      </dd>
                    </div>
                    <div>
                      <dt>Impacto</dt>
                      <dd>
                        {f.impacto} ({f.impacto_valor})
                      </dd>
                    </div>
                  </dl>
                  {f.total === 9 && <span className="c3-pf-max">Puntaje máximo</span>}
                  <div className="c3-pf-foot">
                    <ScoreGrid tiempo={f.tiempo_valor} impacto={f.impacto_valor} />
                    <span className="c3-pf-total">
                      <b>{f.total}</b>/9
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </Reveal>
        )
      })}
    </div>
  )
}

export function PestelChart({ dims, figura }) {
  const [ref, inView] = useInView({ threshold: 0.35 })
  const [hi, setHi] = useState(null)
  const MAX = 35
  return (
    <figure ref={ref} className={`c3-pchart wide ${inView ? 'in' : ''}`}>
      <figcaption className="doc-caption">{figura.titulo}</figcaption>
      <div className="c3-pchart-legend" aria-hidden="true">
        <span className="opp">Oportunidades</span>
        <span className="ame">Amenazas</span>
      </div>
      <div className="c3-pchart-plot" role="list" aria-label="Puntaje de oportunidades y amenazas por dimensión">
        {[0, 5, 10, 15, 20, 25, 30, 35].map((y) => (
          <span key={y} className="c3-pchart-grid" style={{ bottom: `${(y / MAX) * 100}%` }} aria-hidden="true">
            <em>{y}</em>
          </span>
        ))}
        {dims.map((d, i) => (
          <div
            key={d.name}
            role="listitem"
            className={`c3-pchart-col ${hi != null && hi !== i ? 'dim' : ''}`}
            onMouseEnter={() => setHi(i)}
            onMouseLeave={() => setHi(null)}
            aria-label={`${d.name}: ${d.opp} puntos de oportunidad y ${d.ame} de amenaza, total ${d.total}`}
          >
            <div className="c3-pchart-stack" style={{ height: inView ? `${(d.total / MAX) * 100}%` : 0, transitionDelay: `${i * 0.08}s` }}>
              <b className="c3-pchart-total">{d.total}</b>
              {d.ame > 0 && (
                <span className="ame" style={{ flex: `${d.ame} 1 0` }}>
                  {d.ame}
                </span>
              )}
              {d.opp > 0 && (
                <span className="opp" style={{ flex: `${d.opp} 1 0` }}>
                  {d.opp}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
      <div className="c3-pchart-names" aria-hidden="true">
        {dims.map((d) => (
          <span key={d.name}>
            <span className="full">{d.name}</span>
            <span className="abbr">{d.name.slice(0, d.name === 'Ecológico' ? 4 : 3)}.</span>
          </span>
        ))}
      </div>
      <div className="doc-source">{figura.fuente}</div>
    </figure>
  )
}

/* ------------------------------------------------------------------ */
/* Turbulence thermometer                                              */
/* ------------------------------------------------------------------ */
export function Turbulencia({ dims, levels }) {
  const base = dims.map((d) => d.v)
  const [vals, setVals] = useState(base)
  const [sel, setSel] = useState(0)
  const [ref, inView] = useInView({ threshold: 0.3 })
  const total = vals.reduce((a, b) => a + b, 0)
  const avg = total / vals.length
  const changed = vals.some((v, j) => v !== base[j])
  const lvl = Math.round(avg)
  const Y = (v) => 272 - ((v - 1) / 4) * 232
  const shown = inView ? avg : 1
  const set = (j, dv) => {
    setVals((vs) => vs.map((v, k) => (k === j ? Math.min(5, Math.max(1, v + dv)) : v)))
    playBlip(1 + dv * 0.2)
  }
  return (
    <div ref={ref} className={`c3-turb wide ${inView ? 'in' : ''}`}>
      <div className="c3-thermo">
        <svg viewBox="0 0 230 330" role="img" aria-label={`Termómetro de turbulencia: ${avg.toFixed(2)} de 5`}>
          <rect x="36" y="22" width="34" height="270" rx="17" className="c3-t-glass" />
          <rect x="45" y={Y(shown)} width="16" height={300 - Y(shown)} rx="8" className="c3-t-mercury" />
          <circle cx="53" cy="298" r="26" className="c3-t-bulb" />
          <circle cx="45" cy="290" r="7" fill="#fff" opacity=".45" />
          {levels.map((l, j) => (
            <g key={l.n} className={`c3-t-level ${lvl === j + 1 ? 'on' : ''}`}>
              <line x1="74" x2="92" y1={Y(j + 1)} y2={Y(j + 1)} />
              <text x="98" y={Y(j + 1) + 4}>
                {j + 1} · {l.n}
              </text>
            </g>
          ))}
          <g className="c3-t-read" style={{ transform: `translateY(${Y(shown) - Y(1)}px)` }}>
            <path d={`M6,${Y(1)} l22,-10 v20 Z`} />
          </g>
        </svg>
        <div className="c3-thermo-read">
          <span className="big-number">{avg.toFixed(2)}</span>
          <span>
            {total} / {vals.length} · nivel más cercano: <b>{levels[lvl - 1].n.toLowerCase()}</b>
          </span>
          {changed ? <span className="pill c3-hypo">Simulación hipotética</span> : <span className="pill red">Valor del documento</span>}
        </div>
      </div>
      <div className="c3-turb-side">
        <ul className="c3-dims">
          {dims.map((d, j) => (
            <li key={d.d} className={sel === j ? 'sel' : ''}>
              <button className="c3-dim-name" onClick={() => setSel(j)} aria-expanded={sel === j}>
                <b>{d.d}</b>
                <span className="c3-dots" aria-hidden="true">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <i key={n} className={n <= vals[j] ? 'on' : ''} />
                  ))}
                </span>
              </button>
              <span className="c3-step">
                <button onClick={() => set(j, -1)} aria-label={`Bajar ${d.d}`} disabled={vals[j] <= 1}>
                  −
                </button>
                <output>{vals[j]}</output>
                <button onClick={() => set(j, 1)} aria-label={`Subir ${d.d}`} disabled={vals[j] >= 5}>
                  +
                </button>
              </span>
              {sel === j && <p className="c3-dim-j">{d.j}</p>}
            </li>
          ))}
        </ul>
        <div className="c3-turb-actions">
          <button className="btn ghost" onClick={() => (setVals(base), playBlip(0.8))} disabled={!changed}>
            Restaurar valores del documento
          </button>
          <small className="muted">Mueve las puntuaciones para ver cómo cambia el promedio. Cualquier valor distinto al de la Tabla 3.6 es un ejercicio hipotético, no parte del análisis.</small>
        </div>
        <div className="c3-level-card">
          <span className="eyebrow">Nivel {lvl} · {levels[lvl - 1].n}</span>
          <p>{levels[lvl - 1].d}</p>
        </div>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Value chain conveyor                                                */
/* ------------------------------------------------------------------ */
export function Conveyor({ rows, pressure }) {
  const prim = rows.filter((r) => r.tipo === 'Primaria')
  const apoyo = rows.filter((r) => r.tipo === 'Apoyo')
  const [sel, setSel] = useState(rows[1].a)
  const r = rows.find((x) => x.a === sel)
  const pick = (a, i) => (setSel(a), playBlip(1 + i * 0.06))
  return (
    <div className="c3-chain wide">
      <div className="c3-support">
        <span className="c3-chain-tag">Actividades de apoyo</span>
        {apoyo.map((s, i) => (
          <button key={s.a} className={`c3-sup ${sel === s.a ? 'active' : ''} ${pressure.includes(s.a) ? 'press' : ''}`} onClick={() => pick(s.a, i)} aria-pressed={sel === s.a}>
            {s.a}
          </button>
        ))}
      </div>
      <div className="c3-line">
        <span className="c3-chain-tag">Actividades primarias</span>
        <ol className="c3-stations">
          {prim.map((s, i) => (
            <li key={s.a}>
              <button className={`c3-station ${sel === s.a ? 'active' : ''} ${pressure.includes(s.a) ? 'press' : ''}`} onClick={() => pick(s.a, i)} aria-pressed={sel === s.a}>
                <span className="c3-st-n">{i + 1}</span>
                <span className="c3-st-machine" aria-hidden="true">
                  <i />
                </span>
                <span className="c3-st-name">{s.a}</span>
              </button>
            </li>
          ))}
          <li className="c3-margin" aria-hidden="true">
            <span>Margen</span>
          </li>
        </ol>
        <div className="c3-belt" aria-hidden="true">
          {Array.from({ length: 10 }).map((_, i) => (
            <span key={i} style={{ '--d': `${-i * 1.2}s` }} />
          ))}
        </div>
      </div>
      <div className="c3-chain-detail" key={sel}>
        <div className="c3-cd-head">
          <span className={`pill ${r.tipo === 'Primaria' ? 'red' : 'navy'}`}>{r.tipo}</span>
          <h4>{r.a}</h4>
          {pressure.includes(r.a) && <span className="pill c3-press-pill">Punto de presión</span>}
        </div>
        <div className="c3-cd-grid">
          <div>
            <span className="eyebrow">Operación actual en KOF</span>
            <p>{r.op}</p>
          </div>
          <div>
            <span className="eyebrow">Aporte al margen o cuello de botella</span>
            <p>{r.aporte}</p>
          </div>
        </div>
      </div>
      <div className="c3-legend">
        <span className="press">Punto de presión señalado en la interpretación del documento</span>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Span of control (11 direct reports)                                 */
/* ------------------------------------------------------------------ */
export function SpanOfControl() {
  const [ref, inView] = useInView({ threshold: 0.3 })
  const n = 11
  const coo = [3, 5, 7]
  const cooName = ['COO México', 'COO Brasil', 'COO Latinoamérica']
  return (
    <figure ref={ref} className={`c3-span ${inView ? 'in' : ''}`}>
      <svg viewBox="0 0 420 240" role="img" aria-label="Tramo de control: 11 reportes directos al director general, entre ellos tres COO">
        {Array.from({ length: n }).map((_, i) => {
          const a = Math.PI * (1 - i / (n - 1))
          const x = 210 + 170 * Math.cos(a)
          const y = 210 - 170 * Math.sin(a)
          const c = coo.indexOf(i)
          return (
            <g key={i} className={`c3-sp-node ${c >= 0 ? 'coo' : ''}`} style={{ '--d': `${i * 0.06}s` }}>
              <line x1="210" y1="210" x2={x} y2={y} />
              <circle cx={x} cy={y} r={c >= 0 ? 15 : 11} />
              {c >= 0 && (
                <text x={x} y={y - 22} textAnchor="middle">
                  {cooName[c]}
                </text>
              )}
            </g>
          )
        })}
        <path d={capPath(210, 210, 30)} className="c3-sp-ceo" />
        <text x="210" y="215" textAnchor="middle" className="c3-sp-ceo-t">
          CEO
        </text>
      </svg>
      <figcaption className="doc-source">11 reportes directos al director general; se resaltan los tres COO regionales. Visualización del equipo con base en el Capítulo II y la Tabla 3.7.</figcaption>
    </figure>
  )
}

/* ------------------------------------------------------------------ */
/* Risks heatmap + bars                                               */
/* ------------------------------------------------------------------ */
const nivel = (n) => (n >= 21 ? 'crit' : n >= 15 ? 'alto' : n >= 9 ? 'medio' : 'bajo')

export function RiskLab({ risks }) {
  const [sel, setSel] = useState('R1')
  const [ref, inView] = useInView({ threshold: 0.25 })
  const r = risks.find((x) => x.id === sel)
  const pick = (id) => (setSel(id), playBlip(1 + Number(id.slice(1)) * 0.06))
  return (
    <div ref={ref} className={`c3-risk wide ${inView ? 'in' : ''}`}>
      <div className="c3-heat">
        <div className="c3-heat-y">Probabilidad →</div>
        <div className="c3-heat-grid" role="grid" aria-label="Mapa de calor probabilidad por impacto">
          {[5, 4, 3, 2, 1].map((p) =>
            [1, 2, 3, 4, 5].map((i) => {
              const here = risks.filter((x) => x.p === p && x.i === i)
              return (
                <div key={`${p}-${i}`} className={`c3-cell ${nivel(p * i)}`} role="gridcell">
                  <span className="c3-cell-n">{p * i}</span>
                  {here.map((x) => (
                    <button key={x.id} className={`c3-chip ${sel === x.id ? 'active' : ''}`} onClick={() => pick(x.id)} aria-pressed={sel === x.id} title={x.name}>
                      {x.id}
                    </button>
                  ))}
                </div>
              )
            }),
          )}
        </div>
        <div className="c3-heat-xl">
          {[1, 2, 3, 4, 5].map((i) => (
            <span key={i}>{i}</span>
          ))}
        </div>
        <div className="c3-heat-x">Impacto →</div>
        <div className="c3-heat-key">
          <span className="bajo">Bajo 1–8</span>
          <span className="medio">Medio 9–14</span>
          <span className="alto">Alto 15–20</span>
          <span className="crit">Crítico 21–25</span>
        </div>
      </div>
      <div className="c3-risk-side">
        <ul className="c3-rbars">
          {risks.map((x, k) => (
            <li key={x.id}>
              <button className={sel === x.id ? 'active' : ''} onClick={() => pick(x.id)} aria-pressed={sel === x.id}>
                <span className="c3-rb-name">
                  <b>{x.id}</b> {x.name}
                </span>
                <span className="c3-rb-track">
                  <i className={nivel(x.n)} style={{ width: inView ? `${(x.n / 25) * 100}%` : 0, transitionDelay: `${k * 0.1}s` }} />
                  <span className="c3-rb-umbral" title="Umbral alto (15)" />
                </span>
                <span className="c3-rb-val">
                  {x.n} <small>{x.nivel}</small>
                </span>
              </button>
            </li>
          ))}
        </ul>
        <div className="c3-rb-axis">
          <span>0</span>
          <span className="u">umbral alto 15</span>
          <span>25</span>
        </div>
        <div className={`c3-rcard ${nivel(r.n)}`} key={sel}>
          <div className="c3-rcard-head">
            <CapIcon size={58}>{r.id}</CapIcon>
            <div>
              <h4>{r.name}</h4>
              <span className="muted">{r.cat}</span>
            </div>
            <div className="c3-rcard-score">
              <span>
                {r.p} × {r.i}
              </span>
              <b>{r.n}</b>
              <small>{r.nivel}</small>
            </div>
          </div>
          <p>
            <b>Evidencia en KOF:</b> {r.ev}
          </p>
          <p>
            <b>Mitigación sugerida:</b> {r.mit}
          </p>
        </div>
      </div>
    </div>
  )
}
