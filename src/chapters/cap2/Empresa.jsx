import { useState } from 'react'
import { useInView, CountUp } from '../../core/ui.jsx'
import { playBlip } from '../../core/sound.js'
import Envase from './Envase.jsx'
import { ACCIONISTAS, INGRESOS, INGRESOS_9M, PESO_PAISES } from './data.js'

/** Tabla 2.3 como dos barras apiladas (capital vs. voto) + la unidad KOFUBL. */
export function Accionistas() {
  const [hi, setHi] = useState(null)
  const [ref, inView] = useInView({ threshold: 0.3 })
  const bar = (key) => (
    <div className="c2-own-bar">
      {ACCIONISTAS.filter((a) => a[key] != null).map((a, k) => (
        <span
          key={a.serie}
          className={hi != null && hi !== k ? 'dim' : ''}
          style={{ width: inView ? `${a[key]}%` : 0, background: a.c, color: a.c === '#b9bec6' ? '#1a1a1a' : undefined, transitionDelay: `${k * 0.12}s` }}
          onMouseEnter={() => setHi(k)}
          onMouseLeave={() => setHi(null)}
        >
          {a[key] >= 9 && <b>{a[key].toFixed(1)}%</b>}
        </span>
      ))}
    </div>
  )
  return (
    <div className="c2-own" ref={ref}>
      <div className="c2-own-rows">
        <div className="c2-own-label">% del capital</div>
        {bar('cap')}
        <div className="c2-own-label">% de las acciones con voto pleno</div>
        {bar('voto')}
      </div>
      <ul className="c2-own-legend">
        {ACCIONISTAS.map((a, k) => (
          <li key={a.serie} className={hi === k ? 'on' : ''} onMouseEnter={() => setHi(k)} onMouseLeave={() => setHi(null)}>
            <i style={{ background: a.c }} />
            <span>
              <b>Serie {a.serie}</b> · {a.n}
            </span>
            <small>
              {a.cap.toFixed(1)}% capital · {a.voto == null ? 'voto: no aplica' : `${a.voto.toFixed(1)}% voto`}
            </small>
          </li>
        ))}
      </ul>
      <div className="c2-unit">
        <div className="c2-unit-pack" aria-hidden="true">
          {[0, 1, 2].map((k) => (
            <Envase key={`b${k}`} shape="can" color="var(--caramel)" label="B" fill={0.9} />
          ))}
          {[0, 1, 2, 3, 4].map((k) => (
            <Envase key={`l${k}`} shape="can" color="#9aa0a8" label="L" fill={0.9} />
          ))}
        </div>
        <p>
          <b>Una unidad KOFUBL</b> (BMV) = 3 acciones serie B + 5 serie L. <b>Un ADS «KOF»</b> (NYSE) = 10 unidades. Total: 16,806,658,096 acciones.
        </p>
      </div>
    </div>
  )
}

/** 90,200 empleados frente al tope de 250 de la mediana industria: 360 «cajas». */
export function Tarima() {
  const [ref, inView] = useInView({ threshold: 0.25 })
  return (
    <div className={`c2-tarima ${inView ? 'in' : ''}`} ref={ref}>
      <div className="c2-tarima-grid" aria-hidden="true">
        {Array.from({ length: 360 }, (_, k) => (
          <i key={k} className={k === 0 ? 'one' : ''} style={{ '--d': `${(k % 40) * 0.012 + Math.floor(k / 40) * 0.05}s` }} />
        ))}
      </div>
      <div className="c2-tarima-txt">
        <span className="c2-tarima-key">
          <i className="one" /> = 250 trabajadores (tope de la mediana industria, DOF 2009)
        </span>
        <div className="big-number">
          ×<CountUp value={360} />
        </div>
        <p>KOF tiene más de 90,200 empleados: unas 360 veces ese tope.</p>
      </div>
    </div>
  )
}

/** KOF vs. Arca Continental (Tabla 2.5). */
export function Escala() {
  const [ref, inView] = useInView({ threshold: 0.3 })
  const rows = [
    { n: 'Coca-Cola FEMSA', v: 291746, c: 'var(--red)' },
    { n: 'Arca Continental', v: 247926, c: '#9aa0a8' },
  ]
  return (
    <div className="c2-escala" ref={ref}>
      {rows.map((r, k) => (
        <div key={r.n} className="c2-escala-row">
          <span>{r.n}</span>
          <div className="c2-escala-track">
            <i style={{ width: inView ? `${(r.v / 291746) * 100}%` : 0, background: r.c, transitionDelay: `${k * 0.15}s` }} />
          </div>
          <b>Ps. {r.v.toLocaleString('es-MX')} M</b>
        </div>
      ))}
      <p className="c2-escala-note">Ventas 2025. KOF vende 1.18 veces lo que Arca.</p>
    </div>
  )
}

/** Figura 2.2 animada: ingresos 2021–2025 y 9M25–9M26 con margen EBITDA ajustado. */
export function IngresosChart() {
  const [ref, inView] = useInView({ threshold: 0.3 })
  const [showM, setShowM] = useState(true)
  const max = 350
  const col = (d, k) => (
    <div key={d.y} className={`c2-bar ${d.hi ? `hi-${d.hi}` : ''}`} style={{ '--h': inView ? `${(d.v / max) * 100}%` : '0%', '--delay': `${k * 0.12}s` }}>
      <div className="c2-bar-fill">
        <span className="c2-bar-v">{d.v.toFixed(1)}</span>
        {showM && <span className="c2-bar-m">{d.m.toFixed(1)}%</span>}
        <span className="c2-bar-foam" aria-hidden="true" />
      </div>
      {d.g != null && <span className="c2-bar-g">+{d.g}%</span>}
      <span className="c2-bar-y">{d.y}</span>
    </div>
  )
  return (
    <figure className="c2-chart wide" ref={ref}>
      <figcaption className="doc-caption">Figura 2.2. Ingresos y margen EBITDA ajustado de KOF, 2021 a 9M26</figcaption>
      <div className="c2-chart-top">
        <span className="muted">Ingresos en Ps. miles de millones</span>
        <label className="c2-switch">
          <input type="checkbox" checked={showM} onChange={(e) => (setShowM(e.target.checked), playBlip())} /> Margen EBITDA ajustado
        </label>
      </div>
      <div className="c2-bars">
        <div className="c2-bars-group">
          <small>Ejercicios 2021 a 2025</small>
          <div className="c2-bars-row">{INGRESOS.map(col)}</div>
        </div>
        <div className="c2-bars-group sm">
          <small>Enero a septiembre</small>
          <div className="c2-bars-row">{INGRESOS_9M.map((d, k) => col(d, k + 5))}</div>
        </div>
      </div>
      <div className="doc-source">
        Cifras sobre las barras: ingresos totales; dentro, margen EBITDA ajustado; arriba, crecimiento anual citado en el texto. Fuente: elaboración propia con base en Coca-Cola FEMSA (2023, 2024, 2025, 2026c, 2026g).
      </div>
    </figure>
  )
}

const VENCE = [
  { n: 'Nicaragua', d: [2026.37] },
  { n: 'Venezuela*', d: [2026.62], nc: true },
  { n: 'Costa Rica', d: [2027.7] },
  { n: 'Guatemala', d: [2028.29, 2035.2], txt: ['Abril de 2028 (2)', 'Marzo de 2035'] },
  { n: 'Uruguay', d: [2028.45] },
  { n: 'México', d: [2033.45, 2035.37], txt: ['Junio de 2033 (Valle de México y Sureste)', 'Mayo de 2035 (Bajío y Golfo)'] },
  { n: 'Brasil', d: [2034.29] },
  { n: 'Colombia', d: [2034.45] },
  { n: 'Argentina', d: [2034.7] },
  { n: 'Panamá', d: [2034.87] },
]
/** Tabla 2.6 como «fecha de caducidad» de cada contrato. */
export function Caducidad({ rows }) {
  const a = 2026
  const b = 2036
  const [hi, setHi] = useState(null)
  const byName = Object.fromEntries(rows.map((r) => [r[0].replace(' (no consolidada)', '*'), r]))
  return (
    <div className="c2-cad">
      <div className="c2-cad-axis" aria-hidden="true">
        {[2026, 2028, 2030, 2032, 2034, 2036].map((y) => (
          <span key={y} style={{ left: `${((y - a) / (b - a)) * 100}%` }}>
            {y}
          </span>
        ))}
      </div>
      {VENCE.map((v) => {
        const r = byName[v.n]
        return (
          <div key={v.n} className={`c2-cad-row ${v.nc ? 'nc' : ''} ${hi === v.n ? 'on' : ''}`} onMouseEnter={() => setHi(v.n)} onMouseLeave={() => setHi(null)}>
            <span className="c2-cad-n">
              {v.n} <small>{r ? `${r[1].split(' ')[0]} contrato${r[1].startsWith('1') ? '' : 's'}` : ''}</small>
            </span>
            <div className="c2-cad-track">
              {v.d.map((d, k) => (
                <i key={k} style={{ left: `${((d - a) / (b - a)) * 100}%` }} title={v.txt ? v.txt[k] : r?.[2]} />
              ))}
            </div>
            <span className="c2-cad-txt">{r?.[2]}</span>
          </div>
        )
      })}
    </div>
  )
}

/** Utilidad de operación por segmento (cálculo del equipo). */
export function Segmentos() {
  const [ref, inView] = useInView({ threshold: 0.3 })
  const rows = [
    { p: '2025', mc: 60.3, sa: 39.7, ing: 58.1 },
    { p: '9M26', mc: 55.1, sa: 44.9, ing: 57.5 },
  ]
  return (
    <div className="c2-seg" ref={ref}>
      {rows.map((r) => (
        <div key={r.p} className="c2-seg-row">
          <b>{r.p}</b>
          <div className="c2-seg-bar">
            <span className="mc" style={{ width: inView ? `${r.mc}%` : '50%' }}>
              México y Centroamérica {r.mc}%
            </span>
            <span className="sa" style={{ width: inView ? `${r.sa}%` : '50%' }}>
              Sudamérica {r.sa}%
            </span>
          </div>
          <small>Ingresos de México y Centroamérica: {r.ing}%</small>
        </div>
      ))}
      <p className="doc-source">Participación en la utilidad de operación. Cálculo del equipo con Coca-Cola FEMSA (2026a, 2026c).</p>
    </div>
  )
}

/** Figura 2.3 animada: peso de cada país en volumen e ingresos + dona de ingresos. */
export function PesoPaises() {
  const [ref, inView] = useInView({ threshold: 0.25 })
  const [hi, setHi] = useState(null)
  const [orden, setOrden] = useState('ing')
  const max = 50
  const colors = ['var(--red)', 'var(--navy)', 'var(--warn)', 'var(--caramel)', 'var(--ok)', 'var(--navy-soft)', '#9aa0a8']
  const rows = PESO_PAISES.map((r, k) => ({ ...r, c: colors[k] }))
  const sorted = [...rows].sort((x, y) => y[orden] - x[orden])
  const stops = rows
    .map((r, k) => {
      const from = rows.slice(0, k).reduce((a, x) => a + x.ing, 0)
      return `${r.c} ${from}% ${from + r.ing}%`
    })
    .join(',')
  const cur = hi != null ? rows.find((r) => r.n === hi) : null
  return (
    <figure className="c2-peso wide" ref={ref}>
      <figcaption className="doc-caption">Figura 2.3. Peso de cada país en el volumen y en los ingresos de KOF, 2025</figcaption>
      <div className="c2-peso-grid">
        <div>
          <div className="c2-peso-tools">
            <span className="c2-key vol">% del volumen</span>
            <span className="c2-key ing">% de los ingresos</span>
            <span className="c2-peso-sort">
              Ordenar por
              <button className={orden === 'ing' ? 'on' : ''} onClick={() => setOrden('ing')}>
                ingresos
              </button>
              <button className={orden === 'vol' ? 'on' : ''} onClick={() => setOrden('vol')}>
                volumen
              </button>
            </span>
          </div>
          <ul className="c2-peso-list">
            {sorted.map((r, k) => (
              <li key={r.n} className={hi === r.n ? 'on' : ''} onMouseEnter={() => setHi(r.n)} onMouseLeave={() => setHi(null)} style={{ '--delay': `${k * 0.07}s` }}>
                <span className="c2-peso-n">
                  <i style={{ background: r.c }} />
                  {r.n}
                </span>
                <div className="c2-peso-bars">
                  {['vol', 'ing'].map((m) => (
                    <div key={m} className={`c2-peso-bar ${m}`}>
                      <span style={{ width: inView ? `calc((100% - 44px) * ${r[m] / max})` : 0 }} />
                      <b>{r[m].toFixed(1)}%</b>
                    </div>
                  ))}
                </div>
                <span className={`c2-peso-diff ${r.ing > r.vol ? 'up' : r.ing < r.vol ? 'down' : ''}`} title="Ingresos menos volumen (puntos)">
                  {r.ing > r.vol ? '▲' : r.ing < r.vol ? '▼' : '='}
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div className="c2-dona-wrap">
          <div className={`c2-dona ${inView ? 'in' : ''}`} style={{ background: `conic-gradient(${stops})` }}>
            <div className="c2-dona-hole">
              {cur ? (
                <>
                  <b>{cur.ing.toFixed(1)}%</b>
                  <span>{cur.n}</span>
                </>
              ) : (
                <>
                  <b>74.9%</b>
                  <span>México + Brasil</span>
                </>
              )}
            </div>
          </div>
          <small className="muted">Ingresos 2025 por país</small>
        </div>
      </div>
      <div className="doc-source">▲ pesa más en ingresos que en volumen (precio por caja superior al promedio). Fuente: elaboración propia con base en Coca-Cola FEMSA (2026a). Nicaragua, Costa Rica y Panamá se reportan en conjunto.</div>
    </figure>
  )
}
