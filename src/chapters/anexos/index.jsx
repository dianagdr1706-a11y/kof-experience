import { useMemo, useState } from 'react'
import Chapter from '../../core/Chapter.jsx'
import { Section } from '../../core/ui.jsx'
import Bottle from '../../core/Bottle.jsx'
import { Bubbles, Condensation } from '../../core/Effects.jsx'
import { playBlip, playClink, playFizz } from '../../core/sound.js'
import { GLOSARIO, FUENTES_APA } from './data.js'
import './anexos.css'

export const meta = {
  id: 'anexos',
  stop: 10,
  roman: '',
  short: 'Anexos',
  title: 'Anexos y fuentes',
  creative: 'La etiqueta',
  kicker: 'Anexos y respaldo',
  tagline: 'Todos los ingredientes a la vista: glosario buscable de términos y fuentes completas en formato APA 7.ª edición.',
  sections: [
    { id: 'anx-glosario', title: 'Glosario de términos' },
    { id: 'anx-fuentes', title: 'Fuentes de consulta' },
    { id: 'anx-cierre', title: 'El brindis final' },
  ],
  notes: {
    default: 'Anexos y fuentes: respaldo técnico y bibliográfico de todo el proyecto.',
    'anx-glosario': 'Glosario completo del documento (47 términos de la A a la T) con buscador en vivo y filtro por letra y categoría.',
    'anx-fuentes': 'Todas las fuentes en APA 7.ª edición (9 libros/documentos impresos y 34 reportes, sitios oficiales y prensa) con buscador y enlaces directos.',
    'anx-cierre': 'Cierre celebratorio interactivo: destapar y servir la botella para cerrar la presentación antes del pie de página.',
  },
}

const normalize = (s) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')

const GLOSSARY_CATS = ['Todas', 'Estrategia', 'Finanzas', 'Operación', 'Digital', 'Sustentabilidad']
const SOURCE_GROUPS = [
  'Todas',
  'Libros y marcos teóricos',
  'Reportes financieros KOF',
  'Sitio oficial KOF',
  'Competidores, FEMSA y TCCC',
  'Instituciones y prensa',
]

function GlosarioInteractivo() {
  const [query, setQuery] = useState('')
  const [letter, setLetter] = useState('Todas')
  const [cat, setCat] = useState('Todas')

  const letters = useMemo(() => ['Todas', ...Array.from(new Set(GLOSARIO.map((g) => g.letter)))], [])

  const filtered = useMemo(() => {
    const q = normalize(query.trim())
    return GLOSARIO.filter((g) => {
      if (letter !== 'Todas' && g.letter !== letter) return false
      if (cat !== 'Todas' && g.cat !== cat) return false
      if (!q) return true
      return normalize(g.term).includes(q) || normalize(g.def).includes(q)
    })
  }, [query, letter, cat])

  return (
    <div className="wide">
      <div className="anx-toolbar">
        <div className="anx-search-row">
          <input
            type="search"
            className="anx-input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => { if (e.key !== 'Escape') e.stopPropagation() }}
            placeholder="Buscar término o definición (ej. Juntos+, rPET, EBITDA, IEPS, PEYEA)…"
            aria-label="Buscar en el glosario"
          />
          <span className="anx-count" aria-live="polite">
            {filtered.length} de {GLOSARIO.length} términos
          </span>
        </div>

        <div className="anx-chips" role="group" aria-label="Filtrar glosario por categoría">
          {GLOSSARY_CATS.map((c) => (
            <button
              key={c}
              className={`anx-chip ${cat === c ? 'active' : ''}`}
              onClick={() => {
                setCat(c)
                playBlip(1.05)
              }}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="anx-alpha" role="group" aria-label="Filtrar glosario por letra">
          {letters.map((l) => (
            <button
              key={l}
              className={`anx-letter ${letter === l ? 'active' : ''}`}
              onClick={() => {
                setLetter(l)
                playBlip(1.1)
              }}
            >
              {l}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="anx-empty">
          <p style={{ margin: '0 0 10px' }}>No encontramos términos que coincidan con ese filtro.</p>
          <button
            className="btn ghost"
            onClick={() => {
              setQuery('')
              setLetter('Todas')
              setCat('Todas')
            }}
          >
            Limpiar filtros
          </button>
        </div>
      ) : (
        <div className="anx-glossary-grid">
          {filtered.map((g) => (
            <article key={g.term} className="anx-term">
              <div className="anx-term-head">
                <h4>{g.term}</h4>
                <span className="pill">{g.cat}</span>
              </div>
              <p>{g.def}</p>
            </article>
          ))}
        </div>
      )}
    </div>
  )
}

function FuentesInteractivas() {
  const [query, setQuery] = useState('')
  const [group, setGroup] = useState('Todas')
  const [copyState, setCopyState] = useState({ id: null, ok: true })

  const filtered = useMemo(() => {
    const q = normalize(query.trim())
    return FUENTES_APA.filter((f) => {
      if (group !== 'Todas' && f.group !== group) return false
      if (!q) return true
      return (
        normalize(f.citation).includes(q) ||
        normalize(f.group).includes(q) ||
        (f.keywords ? normalize(f.keywords).includes(q) : false)
      )
    })
  }, [query, group])

  const grouped = useMemo(() => {
    const sections = [
      'Libros, informes y documentos impresos',
      'Sitios web, reportes institucionales y documentos en línea',
    ]
    return sections
      .map((sec) => ({
        section: sec,
        items: filtered.filter((f) => f.section === sec),
      }))
      .filter((g) => g.items.length > 0)
  }, [filtered])

  const copyRef = async (item) => {
    let ok = false
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(item.citation)
        ok = true
      } else {
        const ta = document.createElement('textarea')
        ta.value = item.citation
        ta.setAttribute('readonly', '')
        ta.style.position = 'fixed'
        ta.style.opacity = '0'
        document.body.appendChild(ta)
        ta.select()
        ok = document.execCommand('copy')
        document.body.removeChild(ta)
      }
    } catch {
      ok = false
    }
    setCopyState({ id: item.id, ok })
    playBlip(ok ? 1.2 : 0.75)
    setTimeout(() => setCopyState((cur) => (cur.id === item.id ? { id: null, ok: true } : cur)), 1800)
  }

  return (
    <div className="wide">
      <div className="anx-toolbar">
        <div className="anx-search-row">
          <input
            type="search"
            className="anx-input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => { if (e.key !== 'Escape') e.stopPropagation() }}
            placeholder="Buscar autor, año o título (ej. David, Porter, 20-F, 3T26, FEMSA)…"
            aria-label="Buscar en fuentes de consulta"
          />
          <span className="anx-count" aria-live="polite">
            {filtered.length} de {FUENTES_APA.length} fuentes
          </span>
        </div>

        <div className="anx-chips" role="group" aria-label="Filtrar fuentes por grupo">
          {SOURCE_GROUPS.map((g) => (
            <button
              key={g}
              className={`anx-chip ${group === g ? 'active' : ''}`}
              onClick={() => {
                setGroup(g)
                playBlip(1.05)
              }}
            >
              {g}
            </button>
          ))}
        </div>
      </div>

      {grouped.length === 0 ? (
        <div className="anx-empty">
          <p style={{ margin: '0 0 10px' }}>No hay fuentes que coincidan con tu búsqueda.</p>
          <button
            className="btn ghost"
            onClick={() => {
              setQuery('')
              setGroup('Todas')
            }}
          >
            Ver todas las fuentes
          </button>
        </div>
      ) : (
        grouped.map((g) => (
          <div key={g.section} className="anx-group-block">
            <div className="anx-group-head">
              <h3>{g.section}</h3>
              <span className="pill navy">{g.items.length}</span>
            </div>
            <ul className="anx-ref-list">
              {g.items.map((item) => (
                <li key={item.id} className="anx-ref">
                  <p className="anx-ref-text">{item.citation}</p>
                  <div className="anx-ref-foot">
                    <span className="pill">{item.group}</span>
                    <div className="anx-ref-actions">
                      <button className="anx-mini-btn" onClick={() => copyRef(item)}>
                        {copyState.id === item.id ? (copyState.ok ? '✓ Copiada' : 'No se pudo copiar') : 'Copiar APA'}
                      </button>
                      {item.url && (
                        <a className="anx-mini-btn" href={item.url} target="_blank" rel="noopener noreferrer">
                          Abrir fuente ↗
                        </a>
                      )}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))
      )}
    </div>
  )
}

function BrindisFinal() {
  const [poured, setPoured] = useState(false)

  const handlePour = () => {
    if (poured) {
      playBlip(0.95)
      setPoured(false)
      setTimeout(() => setPoured(true), 700)
    } else {
      setPoured(true)
    }
    setTimeout(() => playFizz(), poured ? 700 : 0)
    setTimeout(() => playClink(), poured ? 1150 : 450)
  }

  return (
    <div className={`anx-celebrate wide ${poured ? 'poured' : ''}`}>
      <Condensation count={48} seed={99} />
      <Bubbles count={poured ? 26 : 10} seed={55} maxSize={18} />

      <div className="anx-celebrate-copy">
        <div className="eyebrow">Fin del recorrido · Parada 10 de 10</div>
        <h3>{poured ? '¡Salud por la ruta completa!' : '¿Listos para el brindis final?'}</h3>
        <p>
          {poured
            ? 'Recorriste los seis capítulos, el diagnóstico cuantitativo, los escenarios 2027, el tablero con semáforo, el quiz y las 43 fuentes verificadas del proyecto KOF.'
            : 'Destapa la última botella para servir el brindis de cierre del Proyecto Final de Administración Estratégica sobre Coca-Cola FEMSA (IPN · UPIICSA).'}
        </p>
        <button className="btn white" onClick={handlePour}>
          {poured ? 'Volver a servir' : '¡Destapar y brindar!'}
        </button>
      </div>

      <div className="anx-pour-stage" aria-hidden="true">
        <div className="anx-pour-bottle">
          <Bottle level={poured ? 0.35 : 0.92} showCap={true} capOff={poured} bubbles={true} label="KOF" />
        </div>
        <div className="anx-stream" />
        <div className="anx-glass">
          <svg viewBox="0 0 90 136">
            <defs>
              <clipPath id="anx-glass-clip">
                <path d="M12,14 L78,14 L70,124 C69,129 65,132 60,132 L30,132 C25,132 21,129 20,124 Z" />
              </clipPath>
            </defs>
            <path d="M12,14 L78,14 L70,124 C69,129 65,132 60,132 L30,132 C25,132 21,129 20,124 Z" fill="rgba(255,255,255,0.16)" />
            <g clipPath="url(#anx-glass-clip)">
              <g className="anx-glass-liq" style={{ transform: `translateY(${poured ? 28 : 134}px)` }}>
                <rect x="0" y="10" width="90" height="130" fill="var(--cola)" />
                <rect x="0" y="0" width="90" height="14" rx="6" fill="#f7e3cc" opacity="0.92" />
              </g>
            </g>
            <path
              d="M12,14 L78,14 L70,124 C69,129 65,132 60,132 L30,132 C25,132 21,129 20,124 Z"
              fill="none"
              stroke="rgba(255,255,255,0.92)"
              strokeWidth="3"
            />
          </svg>
        </div>
        <div className="anx-sparks">
          {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
            <i key={a} style={{ '--a': `${a}deg` }} />
          ))}
        </div>
      </div>
    </div>
  )
}

export default function Anexos() {
  return (
    <Chapter meta={meta}>
      <Section id="anx-glosario" title="Glosario de términos" kicker="Ingredientes del proyecto">
        <p className="lead">
          Definiciones exactas de los conceptos estratégicos, financieros, digitales, operativos y de sustentabilidad usados a lo largo de los seis capítulos.
        </p>
        <GlosarioInteractivo />
      </Section>

      <Section id="anx-fuentes" title="Fuentes de consulta" kicker="Norma APA 7.ª edición">
        <p className="lead">
          Las fuentes de consulta se presentan en orden alfabético, organizadas por categoría y estructuradas bajo la norma APA (7.ª edición) en español.
        </p>
        <FuentesInteractivas />
      </Section>

      <Section id="anx-cierre" title="El brindis final" kicker="Cierre de la experiencia">
        <BrindisFinal />
      </Section>
    </Chapter>
  )
}
