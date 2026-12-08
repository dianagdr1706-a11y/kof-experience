import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useSyncExternalStore } from 'react'

gsap.registerPlugin(ScrollTrigger)

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

let lenis = null
let progress = 0
const listeners = new Set()

function computeProgress() {
  const max = document.documentElement.scrollHeight - window.innerHeight
  const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0
  if (p !== progress) {
    progress = p
    listeners.forEach((l) => l())
  }
}

export function initScroll() {
  if (!prefersReducedMotion() && !lenis) {
    lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1 })
    lenis.on('scroll', ScrollTrigger.update)
    gsap.ticker.add((t) => lenis && lenis.raf(t * 1000))
    gsap.ticker.lagSmoothing(0)
  }
  window.addEventListener('scroll', computeProgress, { passive: true })
  window.addEventListener('resize', computeProgress)
  computeProgress()
  return () => {
    window.removeEventListener('scroll', computeProgress)
    window.removeEventListener('resize', computeProgress)
  }
}

export function lockScroll(locked) {
  document.documentElement.classList.toggle('scroll-locked', locked)
  if (lenis) (locked ? lenis.stop() : lenis.start())
}

export function scrollToId(id, { offset = -72, immediate = false } = {}) {
  const el = typeof id === 'string' ? document.getElementById(id) : id
  if (!el) return
  if (lenis && !immediate) lenis.scrollTo(el, { offset, duration: 1.4 })
  else window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY + offset, behavior: immediate ? 'auto' : 'smooth' })
}

/** Global scroll progress (0..1) of the whole page. */
export function useScrollProgress() {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb)
      return () => listeners.delete(cb)
    },
    () => progress,
    () => 0,
  )
}

export { gsap, ScrollTrigger }
