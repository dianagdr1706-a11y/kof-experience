/* Shared UI kit for every chapter. Import from '../../core/ui.jsx'. */
import { useEffect, useRef, useState, createContext, useContext } from 'react'
import { createPortal } from 'react-dom'
import { prefersReducedMotion } from './scroll.js'
import { playBlip } from './sound.js'

/** Fires once when the element enters the viewport. */
export function useInView(options = { threshold: 0.2 }) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setInView(true)
        io.disconnect()
      }
    }, options)
    io.observe(el)
    return () => io.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  return [ref, inView]
}

/** Fade/slide-in wrapper. */
export function Reveal({ as: Tag = 'div', delay = 0, className = '', style, children, ...rest }) {
  const [ref, inView] = useInView({ threshold: 0.12 })
  return (
    <Tag ref={ref} className={`reveal ${inView ? 'in' : ''} ${className}`} style={{ '--delay': `${delay}s`, ...style }} {...rest}>
      {children}
    </Tag>
  )
}

const fmt = (n, decimals, locale = 'es-MX') => n.toLocaleString(locale, { minimumFractionDigits: decimals, maximumFractionDigits: decimals })

/** Animated number that counts up when visible. */
export function CountUp({ value, decimals = 0, prefix = '', suffix = '', duration = 1.6, className = '' }) {
  const [ref, inView] = useInView({ threshold: 0.4 })
  const [n, setN] = useState(prefersReducedMotion() ? value : 0)
  useEffect(() => {
    if (!inView || prefersReducedMotion()) return setN(value)
    let raf
    const t0 = performance.now()
    const tick = (t) => {
      const k = Math.min(1, (t - t0) / (duration * 1000))
      const e = 1 - Math.pow(1 - k, 3)
      setN(value * e)
      if (k < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, value, duration])
  return (
    <span ref={ref} className={className} style={{ fontVariantNumeric: 'tabular-nums' }}>
      {prefix}
      {fmt(n, decimals)}
      {suffix}
    </span>
  )
}

/** Grid of big key figures. items: [{value, decimals, prefix, suffix, label, note}] */
export function StatGrid({ items, dark = false }) {
  return (
    <div className={`stat-grid ${dark ? 'dark' : ''}`}>
      {items.map((it, i) => (
        <Reveal key={i} delay={i * 0.08} className="stat">
          <div className="big-number">
            <CountUp value={it.value} decimals={it.decimals || 0} prefix={it.prefix || ''} suffix={it.suffix || ''} />
          </div>
          <div className="stat-label">{it.label}</div>
          {it.note && <div className="stat-note">{it.note}</div>}
        </Reveal>
      ))}
    </div>
  )
}

/** Chapter section with anchor (used by sidebar index and presentation mode). */
export function Section({ id, num, title, kicker, children, wide = false, slide = true }) {
  return (
    <section id={id} className={`doc-section ${wide ? 'is-wide' : ''}`} data-slide={slide ? title : undefined}>
      <header className="doc-section-head">
        {num && <span className="doc-section-num">{num}</span>}
        <div>
          {kicker && <div className="eyebrow">{kicker}</div>}
          <h2>{title}</h2>
        </div>
      </header>
      {children}
    </section>
  )
}

/** Sub-heading inside a Section (h3). */
export function Sub({ id, children }) {
  return (
    <h3 id={id} className="doc-sub">
      {children}
    </h3>
  )
}

/** Image figure with caption, source and click-to-zoom. */
export function Figure({ src, alt, caption, source, className = '', maxWidth }) {
  const [open, setOpen] = useState(false)
  return (
    <figure className={`doc-figure ${className}`} style={maxWidth ? { maxWidth } : undefined}>
      {caption && <figcaption className="doc-caption">{caption}</figcaption>}
      <button className="figure-zoom" onClick={() => setOpen(true)} aria-label={`Ampliar: ${alt || caption}`}>
        <img src={src} alt={alt || caption || ''} loading="lazy" />
        <span className="zoom-hint">Ampliar</span>
      </button>
      {source && <div className="doc-source">{source}</div>}
      {open && <Lightbox src={src} alt={alt || caption} onClose={() => setOpen(false)} />}
    </figure>
  )
}

export function Lightbox({ src, alt, onClose }) {
  useEffect(() => {
    const k = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [onClose])
  return createPortal(
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={alt} onClick={onClose}>
      <img src={src} alt={alt} />
      <button className="lightbox-close" aria-label="Cerrar">×</button>
    </div>,
    document.body,
  )
}

/**
 * Document table styled as a bottle label.
 * columns: string[]; rows: (string|ReactNode)[][]; highlight: row index set or fn(row,i)=>bool
 */
export function DocTable({ caption, source, columns, rows, highlight, compact = false, numeric = [] }) {
  const isHi = (r, i) => (typeof highlight === 'function' ? highlight(r, i) : Array.isArray(highlight) ? highlight.includes(i) : false)
  return (
    <figure className={`doc-table-wrap ${compact ? 'compact' : ''}`}>
      {caption && <figcaption className="doc-caption">{caption}</figcaption>}
      <div className="doc-table-scroll" tabIndex={0}>
        <table className="doc-table">
          <thead>
            <tr>
              {columns.map((c, i) => (
                <th key={i} className={numeric.includes(i) ? 'num' : ''}>
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i} className={isHi(r, i) ? 'hi' : ''}>
                {r.map((c, j) => (
                  <td key={j} className={numeric.includes(j) ? 'num' : ''}>
                    {c}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {source && <div className="doc-source">{source}</div>}
    </figure>
  )
}

/** Callout box. variant: 'dato' | 'nota' | 'formula' | 'alerta' */
export function Callout({ variant = 'dato', title, children }) {
  const labels = { dato: 'Dato clave', nota: 'Nota', formula: 'Fórmula', alerta: 'Atención' }
  return (
    <aside className={`callout callout-${variant}`}>
      <div className="callout-title">{title || labels[variant]}</div>
      <div>{children}</div>
    </aside>
  )
}

/** Simple tabs. items: [{id, label, content}] */
export function Tabs({ items, initial = 0, className = '' }) {
  const [i, setI] = useState(initial)
  return (
    <div className={`tabs ${className}`}>
      <div className="tab-list" role="tablist">
        {items.map((t, k) => (
          <button
            key={t.id || k}
            role="tab"
            aria-selected={k === i}
            className={k === i ? 'active' : ''}
            onClick={() => {
              setI(k)
              playBlip(1 + k * 0.08)
            }}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div className="tab-panel" role="tabpanel">
        {items[i].content}
      </div>
    </div>
  )
}

/** Card that flips on click/hover to show the back side. */
export function FlipCard({ front, back, className = '', height = 220 }) {
  const [flipped, setFlipped] = useState(false)
  return (
    <button className={`flip ${flipped ? 'flipped' : ''} ${className}`} style={{ height }} onClick={() => (setFlipped(!flipped), playBlip())} aria-pressed={flipped}>
      <span className="flip-inner">
        <span className="flip-face flip-front">{front}</span>
        <span className="flip-face flip-back">{back}</span>
      </span>
    </button>
  )
}

/** Collapsible "leer más" block to keep long document text available but compact. */
export function ReadMore({ label = 'Leer el texto completo del documento', children, defaultOpen = false }) {
  return (
    <details className="readmore" open={defaultOpen}>
      <summary>{label}</summary>
      <div className="readmore-body">{children}</div>
    </details>
  )
}

/** Small bullet list styled with bubbles. */
export function BubbleList({ items }) {
  return (
    <ul className="bubble-list">
      {items.map((t, i) => (
        <li key={i}>{t}</li>
      ))}
    </ul>
  )
}

const ChapterCtx = createContext(null)
export const ChapterProvider = ChapterCtx.Provider
export const useChapter = () => useContext(ChapterCtx)
