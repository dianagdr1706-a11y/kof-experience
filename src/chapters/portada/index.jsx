import { Condensation, Bubbles, Wave } from '../../core/Effects.jsx'
import { CountUp, Reveal } from '../../core/ui.jsx'
import { scrollToId } from '../../core/scroll.js'
import { Truck } from '../../core/TruckRoute.jsx'
import Bottle from '../../core/Bottle.jsx'
import './portada.css'

export const meta = {
  id: 'portada',
  stop: 1,
  short: 'Salida',
  title: 'El viaje de una botella',
  creative: 'La botella destapada',
  sections: [],
  notes: {
    default:
      'Bienvenida. Presentar al equipo y la idea: en vez de leer un reporte vamos a recorrer la empresa como una botella que se llena. Señalar la botella de la izquierda (progreso) y el camión de arriba (capítulos).',
  },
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

const TICKER = ['Coca-Cola', 'FEMSA', 'Juntos+', '4,150.4 M cajas', 'México', 'Brasil', 'Colombia', 'Guatemala', 'Argentina', 'Uruguay', 'Costa Rica', 'Panamá', 'Nicaragua', 'Venezuela', '55 plantas', 'Fred R. David', 'EFE 3.09', 'EFI 2.71', 'Escenarios 2027']

export default function Portada() {
  return (
    <article id="portada" className="portada" data-stop={1}>
      <section className="hero" data-slide="Bienvenida">
        <Condensation count={80} seed={5} />
        <Bubbles count={26} seed={11} />
        <div className="hero-inner">
          <Reveal className="hero-copy">
            <span className="hero-stamp">Coca-Cola FEMSA · KOF</span>
            <h1>
              No vas a leer un reporte.
              <br />
              <span>Vas a recorrer una empresa.</span>
            </h1>
            <p className="lead">
              El Proyecto Final de Administración Estratégica convertido en una ruta de reparto: diez paradas, de la receta (cómo trabajamos) al brindis (lo que concluimos). La botella de la izquierda se llena mientras avanzas.
            </p>
            <div className="hero-cta">
              <button className="btn white" onClick={() => scrollToId('intro', { offset: 0 })}>
                Empezar el recorrido
              </button>
              <a className="btn hero-ghost" href="./docs/Proyecto_Final_KOF.docx" download>
                Descargar el Word
              </a>
            </div>
          </Reveal>
          <div className="hero-visual" aria-hidden="true">
            <div className="hero-bottles">
              <Bottle level={0.35} showCap={false} stroke="#fff" glass="rgba(255,255,255,.12)" />
              <Bottle level={0.9} label="KOF" stroke="#fff" glass="rgba(255,255,255,.12)" />
              <Bottle level={0.6} showCap={false} stroke="#fff" glass="rgba(255,255,255,.12)" />
            </div>
            <div className="hero-road">
              <Truck className="hero-truck" />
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

      <section className="facts" data-slide="KOF en cifras">
        <Reveal className="facts-head">
          <span className="eyebrow">KOF en una botella</span>
          <h2>El mayor embotellador franquiciatario de Coca-Cola del mundo</h2>
          <p className="muted">Cifras de cierre de 2025 y del tercer trimestre de 2026, tomadas del documento (fuente: Coca-Cola FEMSA, 2026a, 2026c).</p>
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
        <Reveal className="howto">
          <h3>Cómo se recorre este sitio</h3>
          <ol>
            <li>
              <b>Haz scroll.</b> La botella se llena y el camión avanza de parada en parada.
            </li>
            <li>
              <b>Toca todo.</b> Gráficas, tarjetas, mapas y sliders responden.
            </li>
            <li>
              <b>Presenta.</b> Botón «Presentar» o tecla P: pantalla completa, flechas y notas.
            </li>
            <li>
              <b>Cambia el sabor.</b> «Original» rojo o «Sin azúcar» en negro.
            </li>
          </ol>
        </Reveal>
      </section>
    </article>
  )
}
