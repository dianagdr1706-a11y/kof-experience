import { useCallback, useEffect, useState } from 'react'
import { scrollToId } from './scroll.js'
import { CHAPTERS } from '../chapters/index.js'

const fmtTime = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`

/** Presentation mode: fullscreen, arrows jump between [data-slide] blocks, timer and speaker notes. */
export default function Presentation({ active, onExit }) {
  const [i, setI] = useState(0)
  const [slides, setSlides] = useState([])
  const [secs, setSecs] = useState(0)
  const [showNotes, setShowNotes] = useState(true)

  useEffect(() => {
    if (!active) return
    const list = [...document.querySelectorAll('[data-slide]')]
    setSlides(list)
    // start from the slide nearest to the current viewport
    const y = window.innerHeight * 0.3
    let best = 0
    list.forEach((el, k) => {
      if (el.getBoundingClientRect().top <= y) best = k
    })
    setI(best)
    setSecs(0)
    document.documentElement.classList.add('presenting')
    document.documentElement.requestFullscreen?.().catch(() => {})
    const t = setInterval(() => setSecs((s) => s + 1), 1000)
    return () => {
      clearInterval(t)
      document.documentElement.classList.remove('presenting')
      if (document.fullscreenElement) document.exitFullscreen?.().catch(() => {})
    }
  }, [active])

  const go = useCallback(
    (k) => {
      if (!slides.length) return
      const n = Math.max(0, Math.min(slides.length - 1, k))
      setI(n)
      scrollToId(slides[n], { offset: -84 })
    },
    [slides],
  )

  useEffect(() => {
    if (!active) return
    const key = (e) => {
      const t = e.target
      const typing = t.closest?.('input, textarea, select, [contenteditable="true"], [role="slider"]')
      const control = t.closest?.('button, a[href], summary, [role="button"], [role="checkbox"], [role="radio"], [role="tab"], [role="switch"], [tabindex]:not([tabindex="-1"])')
      if (typing && e.key !== 'Escape') return
      if (control && (e.key === ' ' || e.key === 'Enter')) return
      if (['ArrowRight', 'ArrowDown', 'PageDown', ' '].includes(e.key)) (e.preventDefault(), go(i + 1))
      else if (['ArrowLeft', 'ArrowUp', 'PageUp'].includes(e.key)) (e.preventDefault(), go(i - 1))
      else if (e.key === 'Escape') onExit()
      else if (e.key.toLowerCase() === 'n') setShowNotes((v) => !v)
    }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  }, [active, i, go, onExit])

  if (!active) return null
  const el = slides[i]
  const chapterEl = el?.closest('[data-stop]')
  const chapter = CHAPTERS.find((c) => c.meta.id === chapterEl?.id)?.meta
  const sectionId = el?.id
  const note = chapter?.notes?.[sectionId] || chapter?.notes?.default

  return (
    <div className="presenter" role="region" aria-label="Modo presentación">
      <div className="presenter-bar">
        <span className="pill red">{fmtTime(secs)}</span>
        <span className="presenter-where">
          {chapter?.short} · {el?.dataset.slide}
        </span>
        <span className="presenter-count">
          {i + 1} / {slides.length}
        </span>
        <button onClick={() => go(i - 1)} aria-label="Anterior">
          ←
        </button>
        <button onClick={() => go(i + 1)} aria-label="Siguiente">
          →
        </button>
        <button onClick={() => setShowNotes(!showNotes)}>{showNotes ? 'Ocultar notas' : 'Notas'}</button>
        <button onClick={onExit}>Salir (Esc)</button>
      </div>
      {showNotes && note && (
        <div className="presenter-notes">
          <b>Notas del orador</b>
          <p>{note}</p>
        </div>
      )}
    </div>
  )
}
