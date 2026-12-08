import { useState } from 'react'
import { playBlip } from '../../core/sound.js'
import { MAP_W, MAP_H, MAP_SHAPES } from './mapPaths.js'
import { PAISES } from './data.js'

const ORDER = ['MX', 'GT', 'NI', 'CR', 'PA', 'CO', 'VE', 'BR', 'UY', 'AR']
const CA = ['GT', 'NI', 'CR', 'PA']
const METRICS = {
  volPct: { label: '% del volumen', max: 48.5 },
  ingPct: { label: '% de los ingresos', max: 46.7 },
  plantas: { label: 'Plantas', max: 27 },
}
const SHAPE = Object.fromEntries(MAP_SHAPES.filter((s) => s.kof).map((s) => [s.id, s]))
const PINS = [
  { id: 'MX', n: 27 },
  { id: 'CR', n: 7, ca: true },
  { id: 'CO', n: 7 },
  { id: 'VE', n: 3 },
  { id: 'BR', n: 11 },
  { id: 'AR', n: 2 },
  { id: 'UY', n: 1 },
]

/** Mapa SVG de los 10 países de KOF; clic en un país para ver sus datos del documento. */
export default function MapaKOF() {
  const [sel, setSel] = useState('MX')
  const [metric, setMetric] = useState('volPct')
  const [hover, setHover] = useState(null)
  const pick = (id) => {
    setSel(id)
    playBlip(0.9 + ORDER.indexOf(id) * 0.05)
  }
  const p = PAISES[sel]
  const isCA = CA.includes(sel)
  const grouped = (id) => (metric === 'plantas' ? CA.includes(id) : Boolean(PAISES[id].volLabel))
  const fillClass = (id) => (PAISES[id].noCons ? 'nc' : grouped(id) ? 'grp' : '')
  const k = (id) => {
    const v = PAISES[id][metric]
    return v == null || fillClass(id) ? null : Math.max(0.12, v / METRICS[metric].max)
  }
  const route = ORDER.map((id) => SHAPE[id].c.join(',')).join(' ')
  return (
    <div className="c2-map wide">
      <div className="c2-map-svgwrap">
        <div className="c2-map-metrics" role="group" aria-label="Colorear el mapa por">
          {Object.entries(METRICS).map(([m, v]) => (
            <button key={m} className={metric === m ? 'on' : ''} onClick={() => setMetric(m)} aria-pressed={metric === m}>
              {v.label}
            </button>
          ))}
        </div>
        <svg className="c2-map-svg" viewBox={`0 0 ${MAP_W} ${MAP_H}`} role="group" aria-label="Mapa de los territorios de Coca-Cola FEMSA">
          <defs>
            <pattern id="c2-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <rect width="8" height="8" className="c2-hatch-bg" />
              <line x1="0" y1="0" x2="0" y2="8" className="c2-hatch-line" strokeWidth="4" />
            </pattern>
            <pattern id="c2-dots" width="7" height="7" patternUnits="userSpaceOnUse">
              <rect width="7" height="7" className="c2-hatch-bg" />
              <circle cx="3.5" cy="3.5" r="1.8" className="c2-dots-dot" />
            </pattern>
          </defs>
          {MAP_SHAPES.filter((s) => !s.kof).map((s) => (
            <path key={s.id + s.name} d={s.d} className="c2-map-land" />
          ))}
          <polyline points={route} className="c2-map-route" />
          {MAP_SHAPES.filter((s) => s.kof).map((s) => {
            const kk = k(s.id)
            return (
              <path
                key={s.id}
                d={s.d}
                className={`c2-map-kof ${sel === s.id ? 'sel' : ''} ${hover === s.id ? 'hov' : ''} ${fillClass(s.id)}`}
                style={kk == null ? undefined : { '--k': `${Math.round(kk * 100)}%` }}
                role="button"
                tabIndex={0}
                aria-label={PAISES[s.id].n}
                aria-pressed={sel === s.id}
                onClick={() => pick(s.id)}
                onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), pick(s.id))}
                onMouseEnter={() => setHover(s.id)}
                onMouseLeave={() => setHover(null)}
              />
            )
          })}
          {PINS.map((pin) => {
            const [x, y] = SHAPE[pin.id].c
            const dx = pin.ca ? 40 : 0
            const dy = pin.ca ? 34 : 0
            return (
              <g key={pin.id} className={`c2-map-pin ${sel === pin.id || (pin.ca && isCA) ? 'on' : ''}`} transform={`translate(${x + dx},${y + dy})`} onClick={() => pick(pin.id)}>
                {pin.ca && <line x1={-dx} y1={-dy} x2="0" y2="0" className="c2-map-leader" />}
                <circle r="13" />
                <text y="4.5">{pin.n}</text>
              </g>
            )
          })}
          {hover && (
            <text className="c2-map-tip" x={SHAPE[hover].c[0]} y={SHAPE[hover].c[1] - 18} textAnchor="middle">
              {PAISES[hover].n}
            </text>
          )}
        </svg>
        <div className="c2-map-legend">
          <span>
            <i className="cap" /> plantas
          </span>
          <span>
            <i className="grad" /> más intenso = mayor {METRICS[metric].label.toLowerCase()}
          </span>
          <span>
            <i className="grp" /> dato reportado en grupo
          </span>
          <span>
            <i className="nc" /> no consolidada
          </span>
        </div>
      </div>
      <div className="c2-map-side">
        <div className="c2-map-chips" role="group" aria-label="Elegir país">
          {ORDER.map((id) => (
            <button key={id} className={sel === id ? 'on' : ''} onClick={() => pick(id)} aria-pressed={sel === id}>
              {PAISES[id].n}
            </button>
          ))}
        </div>
        <div className={`c2-map-card ${p.noCons ? 'nc' : ''}`} key={sel} aria-live="polite">
          <div className="c2-map-card-head">
            <span className="eyebrow">{p.seg}</span>
            <h3>{p.n}</h3>
            <span className="pill">Cobertura: {p.cob}</span>
          </div>
          <div className="c2-map-stats">
            <div>
              <b>{p.plantas}</b>
              <span>plantas{isCA ? '*' : ''}</span>
            </div>
            <div>
              <b>{p.cd}</b>
              <span>centros de distribución{isCA ? '*' : ''}</span>
            </div>
            <div>
              <b>{p.pdv}</b>
              <span>puntos de venta{isCA ? '*' : ''}</span>
            </div>
            <div>
              <b>{p.vol ?? '—'}</b>
              <span>M de cajas unidad 2025{p.volLabel ? '**' : ''}</span>
            </div>
            <div>
              <b>{p.volPct != null ? `${p.volPct}%` : '—'}</b>
              <span>del volumen{p.volLabel ? '**' : ''}</span>
            </div>
            <div>
              <b>{p.ingPct != null ? `${p.ingPct}%` : '—'}</b>
              <span>de los ingresos{p.volLabel ? '**' : ''}</span>
            </div>
          </div>
          <dl className="c2-map-dl">
            <dt>Contratos de embotellador</dt>
            <dd>
              {p.contratos} · vence: {p.vence}
            </dd>
            <dt>Responsable</dt>
            <dd>{p.resp}</dd>
            {p.vxp && (
              <>
                <dt>Volumen por planta</dt>
                <dd>{p.vxp} M de cajas unidad por planta (cálculo del equipo con la Tabla 2.7)</dd>
              </>
            )}
          </dl>
          <p className="c2-map-extra">{p.extra}</p>
          {isCA && <small className="muted">* Guatemala, Nicaragua, Costa Rica y Panamá se reportan juntos en la Tabla 2.7.{p.volLabel ? ' ** Nicaragua, Costa Rica y Panamá se reportan en conjunto.' : ''}</small>}
          {p.noCons && <small className="muted">Venezuela no forma parte del total consolidado de 55 plantas y 256 centros.</small>}
        </div>
      </div>
    </div>
  )
}
