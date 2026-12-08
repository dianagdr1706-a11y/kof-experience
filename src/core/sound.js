import { useSyncExternalStore } from 'react'

let enabled = false
let ctx = null
const subs = new Set()

export function setSound(on) {
  enabled = on
  if (on) getCtx()
  subs.forEach((s) => s())
}
export const isSoundOn = () => enabled
export function useSound() {
  return useSyncExternalStore((cb) => (subs.add(cb), () => subs.delete(cb)), () => enabled, () => false)
}

function getCtx() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext
    if (!AC) return null
    ctx = new AC()
  }
  if (ctx.state === 'suspended') ctx.resume()
  return ctx
}

function noise(c, seconds) {
  const buf = c.createBuffer(1, c.sampleRate * seconds, c.sampleRate)
  const d = buf.getChannelData(0)
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1
  const src = c.createBufferSource()
  src.buffer = buf
  return src
}

/** "Pshhh": the bottle opening. Plays even if sound is off when `force` is true. */
export function playFizz(force = false) {
  if (!enabled && !force) return
  const c = getCtx()
  if (!c) return
  const t = c.currentTime
  const pop = c.createOscillator()
  const pg = c.createGain()
  pop.type = 'sine'
  pop.frequency.setValueAtTime(900, t)
  pop.frequency.exponentialRampToValueAtTime(120, t + 0.08)
  pg.gain.setValueAtTime(0.5, t)
  pg.gain.exponentialRampToValueAtTime(0.001, t + 0.1)
  pop.connect(pg).connect(c.destination)
  pop.start(t)
  pop.stop(t + 0.12)
  const n = noise(c, 1.6)
  const bp = c.createBiquadFilter()
  bp.type = 'highpass'
  bp.frequency.value = 2500
  const g = c.createGain()
  g.gain.setValueAtTime(0.0001, t)
  g.gain.exponentialRampToValueAtTime(0.35, t + 0.05)
  g.gain.exponentialRampToValueAtTime(0.001, t + 1.5)
  n.connect(bp).connect(g).connect(c.destination)
  n.start(t)
}

/** Short bubble "blip". */
export function playBlip(pitch = 1) {
  if (!enabled) return
  const c = getCtx()
  if (!c) return
  const t = c.currentTime
  const o = c.createOscillator()
  const g = c.createGain()
  o.type = 'sine'
  o.frequency.setValueAtTime(500 * pitch, t)
  o.frequency.exponentialRampToValueAtTime(1300 * pitch, t + 0.06)
  g.gain.setValueAtTime(0.12, t)
  g.gain.exponentialRampToValueAtTime(0.001, t + 0.09)
  o.connect(g).connect(c.destination)
  o.start(t)
  o.stop(t + 0.1)
}

/** Glass "clink" for toasts (brindis). */
export function playClink() {
  if (!enabled) return
  const c = getCtx()
  if (!c) return
  const t = c.currentTime
  ;[2637, 3520, 4186].forEach((f, i) => {
    const o = c.createOscillator()
    const g = c.createGain()
    o.frequency.value = f
    g.gain.setValueAtTime(0.08 / (i + 1), t)
    g.gain.exponentialRampToValueAtTime(0.0005, t + 1.2)
    o.connect(g).connect(c.destination)
    o.start(t)
    o.stop(t + 1.3)
  })
}
