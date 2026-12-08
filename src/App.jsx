import { useEffect, useState } from 'react'
import { initScroll } from './core/scroll.js'
import { setSound, useSound } from './core/sound.js'
import Cover from './core/Cover.jsx'
import BottleProgress from './core/BottleProgress.jsx'
import TruckRoute from './core/TruckRoute.jsx'
import IndexDrawer from './core/IndexDrawer.jsx'
import Presentation from './core/Presentation.jsx'
import Footer from './core/Footer.jsx'
import { CHAPTERS } from './chapters/index.js'
import './styles/core.css'

function Controls({ theme, setTheme, onPresent, onIndex }) {
  const sound = useSound()
  return (
    <div className="controls" role="toolbar" aria-label="Controles">
      <button className={`flavor ${theme}`} onClick={() => setTheme(theme === 'zero' ? 'original' : 'zero')} title="Cambiar sabor del sitio">
        <span className="flavor-dot" />
        {theme === 'zero' ? 'Sin azúcar' : 'Original'}
      </button>
      <button onClick={() => setSound(!sound)} aria-pressed={sound} title="Sonido">
        {sound ? 'Sonido: sí' : 'Sonido: no'}
      </button>
      <button onClick={onIndex} title="Índice del documento">
        Índice
      </button>
      <button className="present-btn" onClick={onPresent} title="Modo presentación (P)">
        Presentar
      </button>
    </div>
  )
}

export default function App() {
  const [opened, setOpened] = useState(() => new URLSearchParams(location.search).has('skip'))
  const [theme, setTheme] = useState('original')
  const [indexOpen, setIndexOpen] = useState(false)
  const [presenting, setPresenting] = useState(false)

  useEffect(() => initScroll(), [])
  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])
  useEffect(() => {
    const k = (e) => {
      if (e.target.closest('input, textarea, select')) return
      if (e.key.toLowerCase() === 'p' && opened) setPresenting((v) => !v)
    }
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [opened])

  return (
    <>
      {!opened && <Cover onOpen={() => setOpened(true)} />}
      <a className="skip-link" href="#intro">
        Saltar al contenido
      </a>
      <TruckRoute onOpenIndex={() => setIndexOpen(true)} />
      <Controls theme={theme} setTheme={setTheme} onPresent={() => setPresenting(true)} onIndex={() => setIndexOpen(true)} />
      <BottleProgress />
      <main>
        {CHAPTERS.map(({ meta, Component }) => (
          <Component key={meta.id} />
        ))}
      </main>
      <Footer />
      <IndexDrawer open={indexOpen} onClose={() => setIndexOpen(false)} />
      <Presentation active={presenting} onExit={() => setPresenting(false)} />
    </>
  )
}
