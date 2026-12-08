import { Condensation, Bubbles, Wave, CrownCap, Ribbon } from '../../core/Effects.jsx'
import { CountUp, Reveal } from '../../core/ui.jsx'
import { scrollToId } from '../../core/scroll.js'
import Bottle from '../../core/Bottle.jsx'
import './portada.css'

export const meta = {
  id: 'portada',
  stop: 1,
  short: 'Portada',
  title: 'Portada',
  kicker: 'Proyecto Final',
  sections: [],
}

const FACTS = [
  { v: 4150.4, d: 1, s: ' M', l: 'cajas unidad vendidas en 2025' },
  { v: 291746, p: 'Ps. ', s: ' M', l: 'ingresos 2025' },
  { v: 2.1, d: 1, s: ' M', l: 'puntos de venta atendidos' },
  { v: 10, l: 'países' },
  { v: 55, l: 'plantas embotelladoras' },
  { v: 256, l: 'centros de distribución' },
  { v: 90200, p: '+', l: 'colaboradores' },
  { v: 268.3, d: 1, s: ' M', l: 'personas en sus territorios' },
]

const TICKER = ['Coca-Cola FEMSA', 'KOF', '4,150.4 M cajas unidad', 'México', 'Brasil', 'Colombia', 'Guatemala', 'Argentina', 'Uruguay', 'Costa Rica', 'Panamá', 'Nicaragua', 'Venezuela', '55 plantas', 'EFE 3.09', 'EFI 2.71', 'MPC 3.82', 'Escenarios 2027']

const CONTENTS = [
  { n: 'I', t: 'Contextualización del proyecto', to: 'cap1' },
  { n: 'II', t: 'La organización – empresa', to: 'cap2' },
  { n: 'III', t: 'Análisis del medio ambiente interno y externo', to: 'cap3' },
  { n: 'IV', t: 'Diseño de estrategias', to: 'cap4' },
  { n: 'V', t: 'Construcción de escenarios', to: 'cap5' },
  { n: 'VI', t: 'Implementación y evaluación de la estrategia', to: 'cap6' },
]

const GUIDE = [
  { t: 'Lectura', d: 'El documento se lee de forma continua; la botella lateral indica el avance y la barra superior el capítulo actual.' },
  { t: 'Elementos interactivos', d: 'Las matrices, gráficas, mapas y simuladores permiten consultar el detalle de cada dato.' },
  { t: 'Modo presentación', d: 'Botón «Presentar» o tecla P: pantalla completa con navegación por diapositivas (flechas ← →).' },
  { t: 'Tema visual', d: '«Original» en rojo o «Sin azúcar» en negro.' },
]

export default function Portada() {
  return (
    <article id="portada" className="portada" data-stop={1}>
      <section className="hero" data-slide="Portada">
        <div className="hero-glow" aria-hidden="true" />
        <Ribbon className="hero-ribbon" />
        <Condensation count={70} seed={5} />
        <Bubbles count={18} seed={11} />
        <div className="hero-inner">
          <Reveal className="hero-copy">
            <img className="hero-logo" src="./media/logo-coca-cola-femsa.png" alt="Coca-Cola FEMSA" />
            <span className="hero-stamp">Proyecto Final · Administración Estratégica</span>
            <h1>
              Análisis y diseño estratégico de <span>Coca-Cola FEMSA</span>
            </h1>
            <p className="lead">
              Diagnóstico del medio ambiente interno y externo, formulación y jerarquización de estrategias, construcción de escenarios 2027 y propuesta de implementación y evaluación, con base en el modelo de administración estratégica de Fred R. David.
            </p>
            <div className="hero-cta">
              <button className="btn white" onClick={() => scrollToId('intro', { offset: 0 })}>
                Iniciar lectura
              </button>
              <a className="btn hero-ghost" href="./docs/Proyecto_Final_Administracion_Estrategica_KOF.docx" download>
                Descargar documento (Word)
              </a>
            </div>
          </Reveal>
          <div className="hero-visual" aria-hidden="true">
            <div className="hero-disc" />
            <CrownCap size={86} className="hero-cap c1" color="#fff" ring="var(--red)" />
            <CrownCap size={58} className="hero-cap c2" color="#fff" ring="var(--red)" text="" />
            <CrownCap size={70} className="hero-cap c3" color="var(--ink)" ring="#fff" />
            <div className="hero-bottles">
              <Bottle level={0.55} showCap={false} stroke="#fff" glass="rgba(255,255,255,.12)" />
              <Bottle level={0.9} label="KOF" stroke="#fff" glass="rgba(255,255,255,.14)" />
              <Bottle level={0.7} showCap={false} stroke="#fff" glass="rgba(255,255,255,.12)" />
            </div>
          </div>
        </div>
        <div className="ticker" aria-hidden="true">
          <div className="ticker-track">
            {[...TICKER, ...TICKER].map((t, i) => (
              <span key={i}>{t}</span>
            ))}
          </div>
        </div>
        <Wave />
      </section>

      <section className="facts" data-slide="Coca-Cola FEMSA en cifras">
        <Reveal className="facts-head">
          <span className="eyebrow">Coca-Cola FEMSA en cifras</span>
          <h2>El mayor embotellador franquiciatario de Coca-Cola del mundo</h2>
          <p className="muted">Cifras de cierre de 2025 y del tercer trimestre de 2026 (Coca-Cola FEMSA, 2026a, 2026c).</p>
        </Reveal>
        <div className="facts-grid">
          {FACTS.map((f, i) => (
            <Reveal key={i} delay={(i % 4) * 0.08} className="fact-cap">
              <div className="cap-ring">
                <b>
                  <CountUp value={f.v} decimals={f.d || 0} prefix={f.p || ''} suffix={f.s || ''} />
                </b>
              </div>
              <span>{f.l}</span>
            </Reveal>
          ))}
        </div>

        <Reveal className="contents">
          <div className="contents-head">
            <span className="eyebrow">Contenido</span>
            <h3>Estructura del documento</h3>
          </div>
          <ol className="contents-list">
            <li>
              <button onClick={() => scrollToId('intro', { offset: 0 })}>
                <span className="contents-n">—</span>
                <span>Introducción</span>
              </button>
            </li>
            {CONTENTS.map((c) => (
              <li key={c.to}>
                <button onClick={() => scrollToId(c.to, { offset: 0 })}>
                  <span className="contents-n">{c.n}</span>
                  <span>{c.t}</span>
                </button>
              </li>
            ))}
            <li>
              <button onClick={() => scrollToId('conclusiones', { offset: 0 })}>
                <span className="contents-n">—</span>
                <span>Conclusiones, anexos y fuentes de consulta</span>
              </button>
            </li>
          </ol>
        </Reveal>

        <Reveal className="howto">
          <h3>Guía de navegación</h3>
          <ol>
            {GUIDE.map((g) => (
              <li key={g.t}>
                <b>{g.t}.</b> {g.d}
              </li>
            ))}
          </ol>
        </Reveal>
      </section>
    </article>
  )
}
