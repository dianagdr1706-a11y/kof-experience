import { useEffect, useRef, useState } from 'react'
import Bottle from './Bottle.jsx'
import { Condensation, Bubbles, CrownCap, Ribbon } from './Effects.jsx'
import { lockScroll } from './scroll.js'
import { playBlip, playFizz, setSound, useSound } from './sound.js'
import { TEAM } from '../chapters/team.js'

const CAPS = [
  { l: '7%', t: '12%', s: 70, r: -18, d: 0, z: 1.6, red: true },
  { l: '88%', t: '8%', s: 54, r: 40, d: 0.6, z: 1.2 },
  { l: '93%', t: '78%', s: 76, r: 12, d: 2.4, z: 2, red: true },
  { l: '3%', t: '82%', s: 40, r: 70, d: 3, z: 1 },
]

const MESSAGES = ['Diagnóstico interno y externo', 'Formulación de estrategias', 'Escenarios 2027', 'Implementación y evaluación']

const MARQUEE = 'COCA-COLA FEMSA · ADMINISTRACIÓN ESTRATÉGICA · IPN · UPIICSA · 6CM60 · '

const SPRAY = Array.from({ length: 22 }, (_, k) => ({ a: -150 + (k / 21) * 120 + ((k * 37) % 11) - 5, d: 70 + ((k * 53) % 90), s: 6 + ((k * 29) % 12) }))

/** Rotates the project stages under the title. */
function CoverMessages() {
  const [k, setK] = useState(0)
  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return
    const t = setInterval(() => setK((v) => (v + 1) % MESSAGES.length), 2600)
    return () => clearInterval(t)
  }, [])
  return (
    <p className="cover-sub">
      <span className="sr-only">{MESSAGES.join(', ')}</span>
      <span className="cover-sub-n" aria-hidden="true">
        {String(k + 1).padStart(2, '0')}
      </span>
      <span className="cover-sub-msg" key={k} aria-hidden="true">
        {MESSAGES[k]}
      </span>
      <span className="cover-sub-dots" aria-hidden="true">
        {MESSAGES.map((m, i) => (
          <i key={m} className={i === k ? 'on' : ''} />
        ))}
      </span>
    </p>
  )
}

/** Bottle-shaped pointer for the title page; turns into a bottle opener over the cap. */
function CoverCursor() {
  const ref = useRef(null)
  const trail = useRef(null)
  useEffect(() => {
    if (!window.matchMedia?.('(pointer: fine)').matches) return
    const el = ref.current
    let x = innerWidth / 2, y = innerHeight / 2, tx = x, ty = y, rot = 0, raf = 0, last = 0
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const move = (e) => {
      tx = e.clientX
      ty = e.clientY
      el.classList.add('on')
      el.classList.toggle('opener', !!e.target.closest?.('.cover-bottle'))
      const now = performance.now()
      if (!reduce && trail.current && now - last > 40) {
        last = now
        const b = document.createElement('i')
        b.style.left = `${tx + (Math.random() - 0.5) * 14}px`
        b.style.top = `${ty + 10}px`
        b.style.setProperty('--s', `${4 + Math.random() * 8}px`)
        b.addEventListener('animationend', () => b.remove())
        trail.current.appendChild(b)
      }
    }
    const down = () => el.classList.add('press')
    const up = () => el.classList.remove('press')
    const tick = () => {
      const dx = tx - x
      x += dx * 0.35
      y += (ty - y) * 0.35
      rot += (Math.max(-35, Math.min(35, dx * 1.2)) - rot) * 0.2
      el.style.transform = `translate3d(${x}px,${y}px,0) rotate(${rot}deg)`
      raf = requestAnimationFrame(tick)
    }
    tick()
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerdown', down)
    window.addEventListener('pointerup', up)
    document.documentElement.classList.add('bottle-cursor')
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerdown', down)
      window.removeEventListener('pointerup', up)
      document.documentElement.classList.remove('bottle-cursor')
    }
  }, [])
  return (
    <>
      <div className="cursor-trail" ref={trail} aria-hidden="true" />
      <div className="cover-cursor" ref={ref} aria-hidden="true">
        <svg className="cc-bottle" viewBox="-6 -14 112 316">
          <path d="M38 6h24v18c0 14 8 22 14 40 6 18-2 38 4 60 6 22 14 40 14 80 0 40-6 70-10 86-2 6-8 8-14 8H30c-6 0-12-2-14-8-4-16-10-46-10-86 0-40 8-58 14-80 6-22-2-42 4-60 6-18 14-26 14-40z" fill="#3a0d0a" stroke="#fff" strokeWidth="8" />
          <rect x="30" y="-8" width="40" height="18" rx="4" fill="var(--red)" stroke="#fff" strokeWidth="5" />
          <rect x="8" y="160" width="84" height="44" fill="var(--red)" stroke="#fff" strokeWidth="5" />
        </svg>
        <svg className="cc-opener" viewBox="0 0 60 120">
          <rect x="14" y="40" width="32" height="78" rx="14" fill="var(--red)" stroke="#fff" strokeWidth="4" />
          <path d="M8 6h44a6 6 0 0 1 6 6v26a6 6 0 0 1-6 6H8a6 6 0 0 1-6-6V12a6 6 0 0 1 6-6z" fill="#d9d9de" stroke="#fff" strokeWidth="4" />
          <path d="M14 18h22a8 8 0 0 1 0 16H14z" fill="#3a0d0a" />
        </svg>
      </div>
    </>
  )
}

/** Formal title page. Clicking the bottle (or Enter) opens it and enters the site. */
export default function Cover({ onOpen }) {
  const [state, setState] = useState('closed') // closed | opening | gone
  const [pull, setPull] = useState(0)
  const drag = useRef(null)
  const sound = useSound()

  useEffect(() => {
    lockScroll(true)
    return () => lockScroll(false)
  }, [])

  const open = () => {
    if (state !== 'closed') return
    setState('opening')
    playFizz(sound)
    setTimeout(() => {
      lockScroll(false)
      setState('gone')
      onOpen?.()
    }, 1500)
  }

  const onDown = (e) => {
    if (state !== 'closed') return
    drag.current = { y: e.clientY, x: e.clientX, moved: false, step: 0 }
    const move = (ev) => handlers.current.onMove(ev)
    const up = () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', up)
      window.removeEventListener('pointercancel', up)
      handlers.current.onUp()
    }
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)
    window.addEventListener('pointercancel', up)
  }
  const onMove = (e) => {
    const d = drag.current
    if (!d) return
    const dist = Math.max(0, d.y - e.clientY) + Math.abs(e.clientX - d.x) * 0.4
    if (dist > 6) d.moved = true
    const p = Math.min(1, dist / 120)
    setPull(p)
    const step = Math.floor(p * 4)
    if (step > d.step) {
      d.step = step
      playBlip(0.8 + step * 0.15)
    }
    if (p >= 1) {
      drag.current = { ...d, done: true }
      open()
    }
  }
  const onUp = () => {
    const d = drag.current
    if (!d) return
    if (!d.done) setPull(0)
    drag.current = d.moved ? { ...d, ended: true } : null
  }
  const handlers = useRef({})
  useEffect(() => {
    handlers.current = { onMove, onUp }
  })
  const onClick = () => {
    if (drag.current?.ended || drag.current?.done) {
      drag.current = null
      return
    }
    open()
  }

  useEffect(() => {
    const k = (e) => (e.key === 'Enter' || e.key === ' ' || e.key === 'Escape') && open()
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  })

  const parallax = (e) => {
    const el = e.currentTarget
    el.style.setProperty('--mx', ((e.clientX / innerWidth) * 2 - 1).toFixed(3))
    el.style.setProperty('--my', ((e.clientY / innerHeight) * 2 - 1).toFixed(3))
  }

  if (state === 'gone') return null
  return (
    <div className={`cover ${state}`} role="dialog" aria-label="Portada del Proyecto Final" onPointerMove={parallax}>
      <div className="cover-glow" aria-hidden="true" />
      <div className="cover-bigtext" aria-hidden="true">KOF</div>
      <Condensation count={70} seed={42} />
      {state === 'opening' && <Bubbles count={70} seed={9} maxSize={30} />}
      <CoverCursor />

      <header className="cover-top">
        <img src="./media/logo-ipn.png" alt="Instituto Politécnico Nacional" />
        <div>
          <b>Instituto Politécnico Nacional</b>
          <span>Unidad Profesional Interdisciplinaria de Ingeniería y Ciencias Sociales y Administrativas</span>
          <span>Licenciatura en Ciencias de la Informática</span>
        </div>
        <img src="./media/logo-upiicsa.png" alt="UPIICSA" />
      </header>

      <div className="cover-stage">
        <div className="cover-band" aria-hidden="true">
          <div className="cover-marquee">
            <span>{MARQUEE.repeat(4)}</span>
            <span>{MARQUEE.repeat(4)}</span>
          </div>
          <Ribbon className="cover-ribbon" />
          <div className="cover-marquee bottom">
            <span>{MARQUEE.repeat(4)}</span>
            <span>{MARQUEE.repeat(4)}</span>
          </div>
        </div>
        <div className="cover-floor" aria-hidden="true" />

        <div className="cover-caps" aria-hidden="true">
          {CAPS.map((c, i) => (
            <span key={i} className="cover-cap-wrap" style={{ left: c.l, top: c.t, '--z': c.z, '--i': i }}>
              <CrownCap size={c.s} className="cover-cap" style={{ '--r': `${c.r}deg`, '--d': `${c.d}s` }} color={c.red ? 'var(--red)' : '#fff'} ring={c.red ? '#fff' : 'var(--red)'} text={i % 2 ? '' : 'KOF'} />
            </span>
          ))}
        </div>

        <div className="cover-main">
          <div className="cover-text">
            <div className="cover-label">
              <span>Proyecto Final</span>
              <span>Administración Estratégica</span>
            </div>
            <h1>
              <small>Análisis y diseño estratégico de</small>
              <span className="cover-brand">
                <span>Coca-Cola</span>
                <span>FEMSA</span>
              </span>
            </h1>
            <CoverMessages />
          </div>

          <button
            className={`cover-bottle ${pull > 0 && state === 'closed' ? 'pulling' : ''} ${state}`}
            style={{ '--p': state === 'opening' ? 1 : pull }}
            onPointerDown={onDown}
            onClick={onClick}
            aria-label="Destapar la botella e ingresar al proyecto"
          >
            <span className="cover-bottle-art">
              <Bottle level={0.9} capOff={state === 'opening'} label="KOF" stroke="#fff" glass="rgba(255,255,255,.12)" strokeWidth={3} />
              <span className="cover-cap-ring" aria-hidden="true" />
              <span className="cover-pull-arrow" aria-hidden="true">↑</span>
              {state === 'opening' && (
                <span className="cover-spray" aria-hidden="true">
                  {SPRAY.map((d, k) => (
                    <i key={k} style={{ '--a': `${d.a}deg`, '--dist': `${d.d}px`, '--s': `${d.s}px`, '--k': k }} />
                  ))}
                </span>
              )}
            </span>
            <span className="cover-meter" aria-hidden="true">
              <i style={{ width: `${(state === 'opening' ? 1 : pull) * 100}%` }} />
            </span>
            <span className="cover-hint">{state === 'opening' ? '¡Destapada!' : pull > 0 ? `Presión ${Math.round(pull * 100)}%` : 'Arrastra la corcholata hacia arriba'}</span>
          </button>

          <div className="cover-card">
            <img className="cover-card-logo" src="./media/logo-coca-cola-femsa.png" alt="Coca-Cola FEMSA" />
            <dl className="cover-team">
              <dt>Integrantes</dt>
              <dd>
                <ul>
                  {TEAM.members.map((m) => (
                    <li key={m}>{m}</li>
                  ))}
                </ul>
              </dd>
              <dt>Docente</dt>
              <dd>{TEAM.teacher}</dd>
              <dt>Grupo</dt>
              <dd>6CM60</dd>
            </dl>
          </div>
        </div>
      </div>

      <footer className="cover-bottom">
        <button className={`sound-toggle ${sound ? 'on' : ''}`} onClick={() => setSound(!sound)} aria-pressed={sound}>
          {sound ? 'Sonido activado' : 'Activar sonido'}
        </button>
        <span className="cover-disclaimer">Trabajo académico sin afiliación con The Coca-Cola Company ni con Coca-Cola FEMSA.</span>
        <span>Arrastra la corcholata, haz clic o presiona Enter</span>
      </footer>
    </div>
  )
}
