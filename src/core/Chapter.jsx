import { useEffect, useState } from 'react'
import { Condensation, Bubbles, Wave } from './Effects.jsx'
import Bottle from './Bottle.jsx'
import { ChapterProvider } from './ui.jsx'
import { scrollToId } from './scroll.js'

/** Red chapter cover inspired by the Word document covers: drops, bottle silhouette and white wave. */
export function ChapterCover({ meta }) {
  return (
    <header className="chapter-cover" data-slide={meta.title} id={`${meta.id}-cover`}>
      <Condensation count={70} seed={meta.stop * 13 + 1} />
      <Bubbles count={14} seed={meta.stop * 7 + 2} />
      <div className="chapter-cover-inner">
        <div className="chapter-cover-text">
          <div className="chapter-stop">
            Parada {String(meta.stop).padStart(2, '0')} · {meta.creative}
          </div>
          {meta.kicker && <div className="chapter-kicker">{meta.kicker}</div>}
          <h1 className="chapter-title">{meta.title}</h1>
          {meta.tagline && <p className="chapter-tagline">{meta.tagline}</p>}
          {meta.sections?.length > 0 && (
            <ol className="chapter-mini-toc">
              {meta.sections.map((s) => (
                <li key={s.id}>
                  <button onClick={() => scrollToId(s.id)}>{s.title}</button>
                </li>
              ))}
            </ol>
          )}
        </div>
        <div className="chapter-cover-bottle" aria-hidden="true">
          <Bottle level={0.55 + (meta.stop % 4) * 0.1} showCap={false} stroke="rgba(255,255,255,.9)" glass="rgba(255,255,255,.12)" />
          {meta.roman && <span className="chapter-roman">{meta.roman}</span>}
        </div>
      </div>
      <Wave />
    </header>
  )
}

/** Sticky in-chapter index that tracks the section being read. */
function ChapterIndex({ meta }) {
  const [active, setActive] = useState(meta.sections?.[0]?.id)
  useEffect(() => {
    const els = (meta.sections || []).map((s) => document.getElementById(s.id)).filter(Boolean)
    if (!els.length) return
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id))
      },
      { rootMargin: '-35% 0px -60% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [meta])
  if (!meta.sections?.length) return null
  return (
    <nav className="chapter-index" aria-label={`Índice de ${meta.title}`}>
      <div className="eyebrow">{meta.kicker || meta.creative}</div>
      <ol>
        {meta.sections.map((s) => (
          <li key={s.id} className={active === s.id ? 'active' : ''}>
            <button onClick={() => scrollToId(s.id)}>{s.title}</button>
          </li>
        ))}
      </ol>
    </nav>
  )
}

/** Wraps a chapter: cover + two-column reading layout (index | content). */
export default function Chapter({ meta, children, cover = true }) {
  return (
    <ChapterProvider value={meta}>
      <article id={meta.id} className={`chapter chapter-${meta.id}`} data-stop={meta.stop}>
        {cover && <ChapterCover meta={meta} />}
        <div className="chapter-body">
          <ChapterIndex meta={meta} />
          <div className="chapter-content">{children}</div>
        </div>
      </article>
    </ChapterProvider>
  )
}
