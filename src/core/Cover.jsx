import { useEffect, useState } from 'react'
import Bottle from './Bottle.jsx'
import { Condensation, Bubbles } from './Effects.jsx'
import { lockScroll } from './scroll.js'
import { playFizz, setSound, useSound } from './sound.js'
import { TEAM } from '../chapters/team.js'

/** Intro overlay: a closed bottle. Click the cap to open and enter the site. */
export default function Cover({ onOpen }) {
  const [state, setState] = useState('closed') // closed | opening | gone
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

  useEffect(() => {
    const k = (e) => (e.key === 'Enter' || e.key === ' ' || e.key === 'Escape') && open()
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  })

  if (state === 'gone') return null
  return (
    <div className={`cover ${state}`} role="dialog" aria-label="Portada: destapa la botella para entrar">
      <Condensation count={110} seed={42} />
      {state === 'opening' && <Bubbles count={60} seed={9} maxSize={30} />}
      <div className="cover-top">
        <img src="./media/logo-ipn.png" alt="Instituto Politécnico Nacional" />
        <div>
          <b>Instituto Politécnico Nacional</b>
          <span>UPIICSA · Licenciatura en Ciencias de la Informática</span>
        </div>
        <img src="./media/logo-upiicsa.png" alt="UPIICSA" />
      </div>
      <div className="cover-main">
        <div className="cover-text">
          <span className="eyebrow cover-eyebrow">Proyecto final · Administración Estratégica · 6CM60</span>
          <h1>
            El viaje de una <em>botella</em>
          </h1>
          <p className="cover-sub">Análisis y diseño estratégico de Coca-Cola FEMSA</p>
          <div className="cover-team">
            <div>
              <small>Equipo</small>
              <ul>
                {TEAM.members.map((m) => (
                  <li key={m}>{m}</li>
                ))}
              </ul>
            </div>
            <div>
              <small>Docente</small>
              <p>{TEAM.teacher}</p>
            </div>
          </div>
        </div>
        <button className="cover-bottle" onClick={open} aria-label="Destapar la botella y entrar">
          <Bottle level={0.86} capOff={state === 'opening'} label="KOF" stroke="#fff" glass="rgba(255,255,255,.15)" strokeWidth={3} />
          <span className="cover-hint">{state === 'closed' ? 'Toca la corcholata para destapar' : '¡Pshhh!'}</span>
        </button>
      </div>
      <div className="cover-bottom">
        <button className={`sound-toggle ${sound ? 'on' : ''}`} onClick={() => setSound(!sound)} aria-pressed={sound}>
          {sound ? 'Sonido activado' : 'Activar sonido'}
        </button>
        <span>Presiona Enter para entrar</span>
      </div>
    </div>
  )
}
