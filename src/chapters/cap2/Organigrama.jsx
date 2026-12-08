import { useState } from 'react'
import { playBlip } from '../../core/sound.js'
import { ORG } from './data.js'

const find = (n, id) => {
  if (n.id === id) return n
  for (const c of [...(n.side || []), ...(n.children || [])]) {
    const f = find(c, id)
    if (f) return f
  }
  return null
}

function Node({ n, sel, onSel, className = '' }) {
  return (
    <button className={`c2-org-node ${n.dashed ? 'dashed' : ''} ${n.group ? 'group' : ''} ${sel === n.id ? 'on' : ''} ${className}`} onClick={() => onSel(n.id)} aria-pressed={sel === n.id}>
      <b>{n.t}</b>
      {n.s && <span>{n.s}</span>}
    </button>
  )
}

/** Figura 2.7 como árbol interactivo: clic en cada caja para ver su detalle; las ramas se abren y cierran. */
export default function Organigrama() {
  const [sel, setSel] = useState('ceo')
  const [open, setOpen] = useState({ comites: true, ops: true, neg: true, corp: true, 'coo-la': false })
  const pick = (id) => {
    setSel(id)
    playBlip(1.1)
  }
  const toggle = (id) => setOpen((o) => ({ ...o, [id]: !o[id] }))
  const asamblea = ORG
  const consejo = ORG.children[0]
  const ceo = consejo.children[0]
  const cur = find(ORG, sel)
  return (
    <div className="c2-org wide">
      <div className="c2-org-tree">
        <div className="c2-org-spine">
          <Node n={asamblea} sel={sel} onSel={pick} className="top" />
          <span className="c2-org-v" />
          <div className="c2-org-row">
            <Node n={consejo} sel={sel} onSel={pick} className="top" />
            <div className="c2-org-side">
              <button className="c2-org-toggle" onClick={() => toggle('comites')} aria-expanded={open.comites}>
                Comités del Consejo {open.comites ? '−' : '+'}
              </button>
              {open.comites && consejo.side.map((c) => <Node key={c.id} n={c} sel={sel} onSel={pick} className="mini" />)}
            </div>
          </div>
          <span className="c2-org-v" />
          <div className="c2-org-row">
            <Node n={ceo} sel={sel} onSel={pick} className="top ceo" />
            <div className="c2-org-side">
              {ceo.side.map((c) => (
                <Node key={c.id} n={c} sel={sel} onSel={pick} className="mini" />
              ))}
            </div>
          </div>
          <span className="c2-org-v" />
        </div>
        <div className="c2-org-branches">
          {ceo.children.map((g) => (
            <div key={g.id} className={`c2-org-branch ${g.id}`}>
              <div className="c2-org-ghead">
                <button className={`c2-org-gname ${sel === g.id ? 'on' : ''}`} onClick={() => pick(g.id)}>
                  {g.t}
                </button>
                <button className="c2-org-toggle" onClick={() => toggle(g.id)} aria-expanded={open[g.id]} aria-label={`${open[g.id] ? 'Cerrar' : 'Abrir'} ${g.t}`}>
                  {open[g.id] ? '−' : '+'}
                </button>
              </div>
              {open[g.id] && (
                <div className="c2-org-kids">
                  {g.children.map((c) => (
                    <div key={c.id} className="c2-org-kid">
                      <Node n={c} sel={sel} onSel={pick} />
                      {c.children && (
                        <>
                          <button className="c2-org-toggle sub" onClick={() => toggle(c.id)} aria-expanded={open[c.id]}>
                            Direcciones por país {open[c.id] ? '−' : '+'}
                          </button>
                          {open[c.id] && (
                            <div className="c2-org-countries">
                              {c.children.map((cc) => (
                                <Node key={cc.id} n={cc} sel={sel} onSel={pick} className="mini" />
                              ))}
                            </div>
                          )}
                        </>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
      <aside className="c2-org-detail" aria-live="polite" key={sel}>
        <span className="eyebrow">{cur.dashed ? 'Relación inferida por el equipo' : 'Organigrama general'}</span>
        <h4>{cur.t}</h4>
        {cur.s && <p className="c2-org-who">{cur.s}</p>}
        {cur.d && <p>{cur.d}</p>}
        {cur.children && !cur.group && cur.id !== 'coo-la' && <small className="muted">Depende de este nivel: {cur.children.map((c) => c.t).join(', ')}.</small>}
        {cur.group && <small className="muted">Integrantes: {cur.children.map((c) => c.t.replace('Director de ', '').replace('Director ', '')).join(' · ')}</small>}
      </aside>
      <p className="c2-org-foot doc-source">
        Las líneas punteadas indican una relación inferida por el equipo (el sitio de KOF lista a los directores por país, no su línea de reporte). *Venezuela: inversión no consolidada desde el 31-dic-2017. Fecha de consulta del sitio: 10 y 11-nov-2026.
      </p>
    </div>
  )
}
