import { useCallback, useEffect, useRef, useState } from 'react'
import { prefersReducedMotion, scrollToId } from './scroll.js'
import { Ribbon } from './Effects.jsx'
import { CHAPTERS } from '../chapters/index.js'

const fmtTime = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`
const OVERVIEW_SCROLL = { PageDown: 0.8, PageUp: -0.8, ArrowDown: 0.1, ArrowUp: -0.1, Home: -100, End: 100 }
const chapterOf = (el) => CHAPTERS.find((c) => c.meta.id === el?.closest('[data-stop]')?.id)?.meta

/** Presentation mode: fullscreen slides over the [data-slide] blocks, with animated entrances, chapter transitions and an overview grid. */
export default function Presentation({ active, onExit }) {
  const [i, setI] = useState(0)
  const [slides, setSlides] = useState([])
  const [secs, setSecs] = useState(0)
  const [overview, setOverview] = useState(false)
  const [wipe, setWipe] = useState(null)
  const lastChapter = useRef(null)
  const lockUntil = useRef(0)
  const overviewRef = useRef(null)

  useEffect(() => {
    if (!active) return
    const list = [...document.querySelectorAll('[data-slide]')]
    setSlides(list)
    const y = window.innerHeight * 0.3
    let best = 0
    list.forEach((el, k) => {
      if (el.getBoundingClientRect().top <= y) best = k
    })
    setI(best)
    lastChapter.current = chapterOf(list[best])?.id
    setSecs(0)
    setOverview(false)
    document.documentElement.classList.add('presenting')
    document.documentElement.requestFullscreen?.().catch(() => {})
    requestAnimationFrame(() => scrollToId(list[best], { offset: 0, immediate: true }))
    const t = setInterval(() => setSecs((s) => s + 1), 1000)
    return () => {
      clearInterval(t)
      document.documentElement.classList.remove('presenting')
      if (document.fullscreenElement) document.exitFullscreen?.().catch(() => {})
    }
  }, [active])

  // Highlight the current slide so CSS can animate its entrance.
  useEffect(() => {
    const el = active ? slides[i] : null
    if (!el) return
    el.classList.add('slide-on')
    const ch = chapterOf(el)
    if (ch && lastChapter.current && ch.id !== lastChapter.current && !prefersReducedMotion()) {
      setWipe({ k: Date.now(), roman: ch.roman, short: ch.short, title: ch.title })
    }
    lastChapter.current = ch?.id
    return () => el.classList.remove('slide-on')
  }, [active, slides, i])

  useEffect(() => {
    if (!overview) return
    const prev = document.activeElement
    overviewRef.current?.querySelector('button')?.focus()
    return () => prev?.focus?.({ preventScroll: true })
  }, [overview])

  useEffect(() => {
    if (!wipe) return
    const t = setTimeout(() => setWipe(null), 1400)
    return () => clearTimeout(t)
  }, [wipe])

  // Follow free scrolling (mouse wheel, ↑ ↓) so the highlighted slide stays in sync.
  useEffect(() => {
    if (!active || !slides.length) return
    let raf = 0
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        if (Date.now() < lockUntil.current) return
        const y = window.innerHeight * 0.45
        let best = 0
        slides.forEach((el, k) => {
          if (el.getBoundingClientRect().top <= y) best = k
        })
        setI(best)
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
    }
  }, [active, slides])

  const go = useCallback(
    (k) => {
      if (!slides.length) return
      const n = Math.max(0, Math.min(slides.length - 1, k))
      lockUntil.current = Date.now() + 1500
      setI(n)
      scrollToId(slides[n], { offset: 0, immediate: prefersReducedMotion() })
    },
    [slides],
  )

  useEffect(() => {
    if (!active) return
    const key = (e) => {
      if (overview) {
        if (e.key === 'Escape' || e.key.toLowerCase() === 'g') (e.preventDefault(), setOverview(false))
        else if (OVERVIEW_SCROLL[e.key]) {
          e.preventDefault()
          const box = overviewRef.current
          if (box) box.scrollBy({ top: OVERVIEW_SCROLL[e.key] * box.clientHeight })
        }
        else if (e.key === 'Tab') {
          const items = [...(overviewRef.current?.querySelectorAll('button') ?? [])]
          const first = items[0]
          const last = items[items.length - 1]
          if (!overviewRef.current?.contains(document.activeElement)) (e.preventDefault(), first?.focus())
          else if (e.shiftKey && document.activeElement === first) (e.preventDefault(), last?.focus())
          else if (!e.shiftKey && document.activeElement === last) (e.preventDefault(), first?.focus())
        }
        return
      }
      const t = e.target
      const typing = t.closest?.('input, textarea, select, [contenteditable="true"], [role="slider"]')
      const control = t.closest?.('button, a[href], summary, [role="button"], [role="checkbox"], [role="radio"], [role="tab"], [role="switch"], [tabindex]:not([tabindex="-1"])')
      if (typing && e.key !== 'Escape') return
      if (control && (e.key === ' ' || e.key === 'Enter')) return
      if (['ArrowRight', 'PageDown', ' '].includes(e.key)) (e.preventDefault(), go(i + 1))
      else if (['ArrowLeft', 'PageUp'].includes(e.key)) (e.preventDefault(), go(i - 1))
      else if (e.key === 'Home') (e.preventDefault(), go(0))
      else if (e.key === 'End') (e.preventDefault(), go(slides.length - 1))
      else if (e.key === 'Escape') onExit()
      else if (e.key.toLowerCase() === 'g') setOverview((v) => !v)
    }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  }, [active, i, go, onExit, overview, slides.length])

  if (!active) return null
  const el = slides[i]
  const chapter = chapterOf(el)
  const pct = slides.length > 1 ? (i / (slides.length - 1)) * 100 : 0
  const groups = CHAPTERS.map(({ meta }) => ({ meta, items: slides.map((s, k) => ({ s, k })).filter(({ s }) => chapterOf(s)?.id === meta.id) })).filter((g) => g.items.length)

  return (
    <>
      <div className="present-progress" aria-hidden="true">
        <i style={{ width: `${pct}%` }} />
        {groups.map((g) => (
          <span key={g.meta.id} style={{ left: `${(g.items[0].k / Math.max(1, slides.length - 1)) * 100}%` }} />
        ))}
      </div>

      {wipe && (
        <div className="present-wipe" key={wipe.k} aria-hidden="true">
          <Ribbon className="present-wipe-ribbon" />
          <div className="present-wipe-text">
            <span>{wipe.roman ? `Capítulo ${wipe.roman}` : wipe.short}</span>
            <b>{wipe.title}</b>
          </div>
        </div>
      )}

      {overview && (
        <div className="present-overview" role="dialog" aria-modal="true" aria-label="Vista general de diapositivas" ref={overviewRef} data-lenis-prevent>
          <div className="present-overview-head">
            <b>Vista general</b>
            <button onClick={() => setOverview(false)}>Cerrar (Esc)</button>
          </div>
          <div className="present-overview-grid">
            {groups.map((g) => (
              <section key={g.meta.id}>
                <h3>
                  {g.meta.roman ? <span>{g.meta.roman}</span> : null}
                  {g.meta.title}
                </h3>
                <ol>
                  {g.items.map(({ s, k }) => (
                    <li key={k}>
                      <button
                        className={k === i ? 'current' : ''}
                        onClick={() => {
                          setOverview(false)
                          go(k)
                        }}
                      >
                        <small>{k + 1}</small>
                        {s.dataset.slide}
                      </button>
                    </li>
                  ))}
                </ol>
              </section>
            ))}
          </div>
        </div>
      )}

      <div className="presenter" role="region" aria-label="Modo presentación">
        <div className="presenter-bar">
          <span className="presenter-time">{fmtTime(secs)}</span>
          <span className="presenter-where">
            <b>{chapter?.short}</b> {el?.dataset.slide}
          </span>
          <span className="presenter-count">
            {i + 1} / {slides.length}
          </span>
          <button onClick={() => go(i - 1)} aria-label="Diapositiva anterior">
            ←
          </button>
          <button onClick={() => go(i + 1)} aria-label="Diapositiva siguiente">
            →
          </button>
          <button onClick={() => setOverview((v) => !v)} aria-pressed={overview}>
            Vista general
          </button>
          <button onClick={onExit}>Salir</button>
        </div>
      </div>
    </>
  )
}
