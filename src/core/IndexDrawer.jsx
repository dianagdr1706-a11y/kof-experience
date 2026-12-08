import { useEffect } from 'react'
import { CHAPTERS } from '../chapters/index.js'
import { scrollToId } from './scroll.js'

/** Full document index ("ÍNDICE") as a drawer: keeps the structure of the Word document. */
export default function IndexDrawer({ open, onClose }) {
  useEffect(() => {
    const k = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [onClose])
  const go = (id) => {
    onClose()
    setTimeout(() => scrollToId(id), 50)
  }
  return (
    <div className={`index-drawer ${open ? 'open' : ''}`} aria-hidden={!open}>
      <div className="index-backdrop" onClick={onClose} />
      <aside className="index-panel" role="dialog" aria-label="Índice del documento">
        <div className="index-head">
          <span className="eyebrow">Índice</span>
          <button onClick={onClose} aria-label="Cerrar índice">
            ×
          </button>
        </div>
        <ol className="index-list">
          {CHAPTERS.map((c) => (
            <li key={c.meta.id}>
              <button className="index-chapter" onClick={() => go(c.meta.id)}>
                <span className="index-stop">{c.meta.roman || String(c.meta.stop).padStart(2, '0')}</span>
                <span>
                  {c.meta.title}
                  {c.meta.kicker && c.meta.kicker !== c.meta.title && <small>{c.meta.kicker}</small>}
                </span>
              </button>
              {c.meta.sections?.length > 0 && (
                <ol>
                  {c.meta.sections.map((s) => (
                    <li key={s.id}>
                      <button onClick={() => go(s.id)}>{s.title}</button>
                    </li>
                  ))}
                </ol>
              )}
            </li>
          ))}
        </ol>
        <a className="btn" href="./docs/Proyecto_Final_Administracion_Estrategica_KOF.docx" download>
          Descargar el documento (Word)
        </a>
      </aside>
    </div>
  )
}
