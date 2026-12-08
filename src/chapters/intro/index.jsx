import Chapter from '../../core/Chapter.jsx'
import { Section, StatGrid, Reveal, Callout, ReadMore } from '../../core/ui.jsx'
import { scrollToId } from '../../core/scroll.js'
import Bottle from '../../core/Bottle.jsx'
import './intro.css'

export const meta = {
  id: 'intro',
  stop: 2,
  short: 'Introducción',
  title: 'Introducción',
  creative: 'El primer sorbo',
  kicker: 'Antes de empezar',
  tagline: 'Quién es KOF, qué problema enfrenta en 2026 y qué nos propusimos hacer con ella.',
  sections: [
    { id: 'in-contexto', title: 'KOF y su prueba de 2026' },
    { id: 'in-objetivos', title: 'Objetivo general y específicos' },
    { id: 'in-justificacion', title: 'Justificación' },
    { id: 'in-estructura', title: 'Estructura y límites' },
  ],
  notes: {
    default: 'Introducción: KOF es el mayor embotellador franquiciatario del mundo, pero 2026 trae el IEPS al doble. Objetivo: propuesta estratégica verificable.',
    'in-contexto': 'Remarcar el choque: el IEPS casi se duplica (1.6451 a 3.0818 por litro) y los refrescos siguen siendo 74.7% del volumen.',
    'in-objetivos': 'Cada objetivo específico corresponde a un capítulo. Tocar las corcholatas para saltar a cada uno.',
    'in-justificacion': 'Doble justificación: para KOF (escala, capital, Juntos+) y para nosotros como informáticos (ERP, datos).',
  },
}

const OBJ = [
  { cap: 'I–II', to: 'cap1', t: 'Describir a KOF y justificar el marco teórico.' },
  { cap: 'III', to: 'cap3', t: 'Diagnosticar su entorno interno y externo con FODA, EFE (3.09), EFI (2.71), MPC, PESTEL, turbulencia, cadena de valor y riesgos.' },
  { cap: 'IV', to: 'cap4', t: 'Diseñar y jerarquizar estrategias con FODA, PEYEA, BCG y sustentabilidad.' },
  { cap: 'V', to: 'cap5', t: 'Traducir la estrategia en objetivos, indicadores y tres escenarios.' },
  { cap: 'VI', to: 'cap6', t: 'Proponer cómo se implementaría y evaluaría, con responsables, recursos y tablero de control.' },
]

export default function Intro() {
  return (
    <Chapter meta={meta}>
      <Section id="in-contexto" title="KOF y su prueba de 2026" kicker="Contexto">
        <p className="lead">
          Coca-Cola FEMSA, S.A.B. de C.V. (KOF) es el mayor embotellador franquiciatario de Coca-Cola del mundo por volumen: en 2025 vendió 4,150.4 millones de cajas unidad, obtuvo ingresos por Ps. 291,746 millones y atendió cerca de 2.1 millones de puntos de venta en diez países (Coca-Cola FEMSA, 2026a).
        </p>
        <StatGrid
          items={[
            { value: 4150.4, decimals: 1, suffix: ' M', label: 'cajas unidad en 2025' },
            { value: 291746, prefix: 'Ps. ', suffix: ' M', label: 'ingresos 2025' },
            { value: 2.1, decimals: 1, suffix: ' M', label: 'puntos de venta' },
            { value: 10, label: 'países' },
          ]}
        />
        <p>Sin embargo, en 2026 enfrenta una prueba difícil: el IEPS a bebidas azucaradas en México pasó de Ps. 1.6451 a Ps. 3.0818 por litro y se creó un gravamen de Ps. 1.50 por litro a bebidas con edulcorantes no calóricos, mientras que los refrescos siguen siendo 74.7% de su volumen.</p>
        <Reveal className="ieps wide">
          <div className="ieps-col">
            <span className="eyebrow">IEPS por litro · 2025</span>
            <div className="ieps-bar" style={{ '--h': '53%' }}>
              <span>Ps. 1.6451</span>
            </div>
          </div>
          <div className="ieps-arrow">
            <b>+87%</b>
            <small>casi el doble</small>
          </div>
          <div className="ieps-col">
            <span className="eyebrow">IEPS por litro · 2026</span>
            <div className="ieps-bar hot" style={{ '--h': '100%' }}>
              <span>Ps. 3.0818</span>
            </div>
          </div>
          <div className="ieps-col">
            <span className="eyebrow">Refrescos en el volumen</span>
            <div className="ieps-bottle">
              <Bottle level={0.747} showCap={false} stroke="var(--red)" glass="rgba(228,30,43,.08)" strokeWidth={3} />
              <b>74.7%</b>
            </div>
          </div>
        </Reveal>
        <p>
          El trabajo aplica el <b>modelo integral de administración estratégica de Fred R. David</b> (David y David, 2017), que organiza el proceso en formulación, implementación y evaluación, bajo el supuesto de empresa existente–real y con información exclusivamente pública.
        </p>
      </Section>

      <Section id="in-objetivos" title="Objetivo general y específicos" kicker="La meta">
        <Callout variant="dato" title="Objetivo general">
          Diseñar una propuesta estratégica verificable para KOF, desde el diagnóstico hasta un plan hipotético de implementación y evaluación.
        </Callout>
        <p>Para lograrlo se plantean cinco objetivos específicos. Cada uno es una corcholata: tócala para ir al capítulo.</p>
        <div className="obj-caps wide">
          {OBJ.map((o, i) => (
            <Reveal key={i} delay={i * 0.07}>
              <button className="obj-cap" onClick={() => scrollToId(o.to, { offset: 0 })}>
                <span className="obj-ring">
                  <b>{o.cap}</b>
                </span>
                <span className="obj-text">{o.t}</span>
              </button>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section id="in-justificacion" title="Justificación" kicker="¿Por qué KOF?">
        <div className="grid-2 wide">
          <Reveal className="label-card">
            <span className="label-tag">Para KOF</span>
            <p>
              El diagnóstico muestra que tiene escala, capital y una plataforma digital (<b>Juntos+</b>, más de 1.3 millones de usuarios activos mensuales) para crecer, pero que depende de los refrescos y de México y Brasil (<b>74.9% de los ingresos</b>).
            </p>
          </Reveal>
          <Reveal className="label-card" delay={0.1}>
            <span className="label-tag">Para nosotros</span>
            <p>
              Como estudiantes de Ciencias de la Informática, el caso permite analizar tecnología, datos y procesos con ejemplos reales, como el efecto de la migración al ERP de 2024 sobre el flujo de operación de 2025 (de <b>Ps. 42,442 M</b> a <b>Ps. 30,773 M</b>).
            </p>
          </Reveal>
        </div>
        <Reveal className="erp wide">
          <div>
            <span className="eyebrow">Flujo de operación</span>
            <div className="erp-bars">
              <div style={{ '--w': '100%' }}>
                <span>2024</span>
                <b>Ps. 42,442 M</b>
              </div>
              <div className="down" style={{ '--w': '72.5%' }}>
                <span>2025</span>
                <b>Ps. 30,773 M</b>
              </div>
            </div>
          </div>
          <p className="muted">−27.5% (cálculo del equipo) tras la migración al nuevo ERP: la tecnología también es estrategia.</p>
        </Reveal>
      </Section>

      <Section id="in-estructura" title="Estructura y límites" kicker="El mapa del recorrido">
        <p>El documento se divide en seis capítulos. Cierran las conclusiones, anexos y fuentes en APA 7.ª edición.</p>
        <ol className="route-list wide">
          {[
            ['I', 'cap1', 'Supuesto, metodología, alcance y cronograma.'],
            ['II', 'cap2', 'Historia, estructura, filosofía y organigrama de KOF.'],
            ['III', 'cap3', 'El diagnóstico interno y externo.'],
            ['IV', 'cap4', 'El diseño de las estrategias.'],
            ['V', 'cap5', 'Objetivos, indicadores y escenarios.'],
            ['VI', 'cap6', 'La implementación y la evaluación.'],
          ].map(([r, to, t]) => (
            <li key={r}>
              <button onClick={() => scrollToId(to, { offset: 0 })}>
                <span>{r}</span>
                {t}
              </button>
            </li>
          ))}
        </ol>
        <Callout variant="alerta" title="La letra pequeña de la etiqueta">
          Usamos solo información pública, no entrevistamos a directivos de KOF, las calificaciones de las matrices son valoraciones del equipo y los Capítulos V y VI son proyecciones y planes hipotéticos que KOF no ha adoptado. Cuando una cifra es cálculo o estimación nuestra, se indica así.
        </Callout>
        <ReadMore>
          <p>
            El documento se divide en seis capítulos. El Capítulo I presenta el supuesto, la metodología, el alcance y el cronograma. El II describe la historia, estructura, filosofía y organigrama de KOF. El III reúne el diagnóstico. El IV diseña las estrategias. El V construye objetivos, indicadores y escenarios. El VI plantea la implementación y la evaluación. Cierran las conclusiones, anexos y fuentes en APA 7.ª edición.
          </p>
        </ReadMore>
      </Section>
    </Chapter>
  )
}
