import { useState } from 'react'
import Chapter from '../../core/Chapter.jsx'
import { Section, Sub, Reveal, Figure, DocTable, Callout, ReadMore, FlipCard, BubbleList } from '../../core/ui.jsx'
import { playBlip } from '../../core/sound.js'
import { SUPUESTOS, CRITERIOS, ETAPAS, PASOS, ROLES, REGLAS, FUENTES, ALCANCE, LIMITES, GANTT, HITOS } from './data.js'
import './cap1.css'

export const meta = {
  id: 'cap1',
  stop: 3,
  roman: 'I',
  short: 'Cap. I',
  title: 'Contextualización del proyecto',
  creative: 'La receta',
  kicker: 'Capítulo I',
  tagline: 'Sobre qué empresa trabajamos, bajo qué supuesto, con qué método, hasta dónde llegamos y en cuánto tiempo.',
  sections: [
    { id: 'c1-supuesto', title: '1.1 Supuesto elegido' },
    { id: 'c1-flujo', title: '1.2 Diagrama de flujo' },
    { id: 'c1-metodologia', title: '1.3 Metodología' },
    { id: 'c1-alcance', title: '1.4 Alcance' },
    { id: 'c1-gantt', title: '1.5 Cronograma (Gantt)' },
  ],
  notes: {
    default: 'Capítulo I: la receta del proyecto. Supuesto, flujo, metodología, alcance y cronograma.',
    'c1-supuesto': 'Tres supuestos posibles; elegimos empresa existente–real porque cada cifra se puede verificar. Aclarar que analizamos a KOF, no a The Coca-Cola Company.',
    'c1-flujo': 'Siete etapas con entradas y salidas. Hacer clic en cada etapa. Es lineal pero con retroalimentación.',
    'c1-metodologia': 'Siete pasos de trabajo, roles, cinco reglas de verificación y jerarquía de fuentes.',
    'c1-alcance': 'Qué incluye y qué no. Mencionar los límites: solo información pública, fecha de corte 3T26.',
    'c1-gantt': 'Gantt de cuatro semanas relativas con cuatro hitos. Pasar el cursor por las barras para ver responsables.',
  },
}

function Supuestos() {
  return (
    <div className="grid-3 wide">
      {SUPUESTOS.map((s, i) => (
        <Reveal key={s.name} delay={i * 0.08}>
          <FlipCard
            height={300}
            className={s.chosen ? 'chosen' : 'discarded'}
            front={
              <>
                <span className="flip-stamp">{s.chosen ? 'Elegido' : 'Descartado'}</span>
                <h3>{s.name}</h3>
                <p>{s.what}</p>
                <small>Toca para ver ventaja y limitación</small>
              </>
            }
            back={
              <>
                <b>Ventaja</b>
                <p>{s.pro}</p>
                <b>Limitación</b>
                <p>{s.con}</p>
              </>
            }
          />
        </Reveal>
      ))}
    </div>
  )
}

function Criterios() {
  const [open, setOpen] = useState(0)
  return (
    <div className="criterios wide">
      {CRITERIOS.map((c, i) => (
        <div key={c.c} className={`criterio ${open === i ? 'open' : ''}`}>
          <button onClick={() => (setOpen(open === i ? -1 : i), playBlip(1 + i * 0.1))} aria-expanded={open === i}>
            <span className="criterio-n">{i + 1}</span>
            <span className="criterio-t">{c.c}</span>
            <span className="criterio-w" style={{ '--w': `${100 - i * 15}%` }} title="Peso en la decisión" />
          </button>
          <div className="criterio-body">
            <p>
              <b>Dato verificado:</b> {c.dato}
            </p>
            <p>
              <b>Por qué pesó:</b> {c.porque}
            </p>
          </div>
        </div>
      ))}
      <div className="doc-source">Tabla 1.2. Criterios de selección de la empresa y datos de KOF. Fuente: elaboración propia con base en Coca-Cola FEMSA (2026a, 2026c, 2026d). Ordenados de mayor a menor peso.</div>
    </div>
  )
}

function TcccVsKof() {
  const owners = [
    { n: 'FEMSA', v: 47.2, c: 'var(--red)' },
    { n: 'The Coca-Cola Company', v: 27.8, c: 'var(--navy)' },
    { n: 'Público inversionista', v: 25.0, c: '#b9bec6' },
  ]
  let acc = 0
  const stops = owners.map((o) => `${o.c} ${acc}% ${(acc += o.v)}%`).join(',')
  return (
    <Reveal className="tccc wide">
      <div className="tccc-flow">
        <div className="tccc-node navy">
          <b>The Coca-Cola Company (TCCC)</b>
          <span>Dueña de las marcas; produce y vende el concentrado</span>
        </div>
        <div className="tccc-arrow">concentrado</div>
        <div className="tccc-node red">
          <b>Coca-Cola FEMSA (KOF)</b>
          <span>Embotellador franquiciatario: produce, embotella, distribuye y vende</span>
        </div>
        <div className="tccc-arrow">bebidas</div>
        <div className="tccc-node">
          <b>2.1 M puntos de venta</b>
          <span>En territorios definidos por contratos de embotellador</span>
        </div>
      </div>
      <div className="tccc-owners">
        <div className="donut" style={{ background: `conic-gradient(${stops})` }}>
          <span>
            ¿De quién
            <br />
            es KOF?
          </span>
        </div>
        <ul>
          {owners.map((o) => (
            <li key={o.n}>
              <i style={{ background: o.c }} />
              <b>{o.v.toFixed(1)}%</b> {o.n}
            </li>
          ))}
        </ul>
        <small className="muted">El 25.0% restante es cálculo del equipo (100 − 47.2 − 27.8).</small>
      </div>
    </Reveal>
  )
}

function Flujo() {
  const [i, setI] = useState(0)
  const e = ETAPAS[i]
  return (
    <div className="flujo wide">
      <ol className="flujo-steps">
        {ETAPAS.map((s, k) => (
          <li key={s.name} className={`${k === i ? 'active' : ''} ${k < i ? 'done' : ''}`}>
            <button onClick={() => (setI(k), playBlip(1 + k * 0.08))}>
              <span className="flujo-n">{k + 1}</span>
              <span className="flujo-name">{s.name}</span>
              <small>{s.cap}</small>
            </button>
          </li>
        ))}
      </ol>
      <div className="flujo-detail" key={i}>
        <div className="flujo-io">
          <div>
            <span className="eyebrow">Entra</span>
            <p>{e.in}</p>
          </div>
          <div className="flujo-machine" aria-hidden="true">
            <span />
          </div>
          <div>
            <span className="eyebrow">Sale</span>
            <p>{e.out}</p>
          </div>
        </div>
        {e.why && <p className="muted flujo-why">{e.why}</p>}
        <div className="flujo-nav">
          <button className="btn ghost" disabled={i === 0} onClick={() => setI(i - 1)}>
            ← Anterior
          </button>
          <button className="btn" disabled={i === ETAPAS.length - 1} onClick={() => setI(i + 1)}>
            Siguiente etapa →
          </button>
        </div>
      </div>
    </div>
  )
}

function Piramide() {
  return (
    <div className="piramide wide">
      {FUENTES.map((f, i) => (
        <Reveal key={f.n} delay={i * 0.08} className="piso" style={{ '--i': i }}>
          <span className="piso-n">{f.n}</span>
          <div>
            <b>{f.tipo}</b>
            <small>{f.ej}</small>
          </div>
          <span className="piso-trat">{f.trat}</span>
        </Reveal>
      ))}
    </div>
  )
}

function Gantt() {
  const [hover, setHover] = useState(null)
  const W = 4
  return (
    <div className="gantt wide">
      <div className="gantt-head">
        <span>Actividad</span>
        {[1, 2, 3, 4].map((w) => (
          <span key={w}>Semana {w}</span>
        ))}
      </div>
      {GANTT.map((g, i) => (
        <div key={g.a} className={`gantt-row ${hover === i ? 'hover' : ''}`} onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)} onFocus={() => setHover(i)} tabIndex={0}>
          <span className="gantt-name">{g.a}</span>
          <div className="gantt-track">
            <Reveal className={`gantt-bar t-${g.tipo}`} delay={i * 0.04} style={{ left: `${((g.from - 1) / W) * 100}%`, width: `${((g.to - g.from + 1) / W) * 100}%` }}>
              <span>{g.ent}</span>
            </Reveal>
          </div>
          {hover === i && (
            <div className="gantt-tip">
              <b>{g.a}</b>
              <span>
                Semana {g.sem} · {g.rol}
              </span>
              <span>Responsable: {g.resp}</span>
              <span>Entregable: {g.ent}</span>
            </div>
          )}
        </div>
      ))}
      <div className="gantt-milestones">
        <span />
        <div className="gantt-track">
          {HITOS.map((h) => (
            <span key={h.id} className="hito" style={{ left: `${(h.at / W) * 100}%` }} title={h.t}>
              <b>{h.id}</b>
              <small>{h.t}</small>
            </span>
          ))}
        </div>
      </div>
      <div className="gantt-legend">
        <span className="t-cap">Capítulos</span>
        <span className="t-rev">Revisión</span>
        <span className="t-gest">Gestión y entrega</span>
      </div>
    </div>
  )
}

export default function Cap1() {
  return (
    <Chapter meta={meta}>
      <Section id="c1-supuesto" num="1.1" title="Supuesto elegido: empresa existente–real" kicker="Ingrediente base">
        <p className="lead">
          Antes de analizar cualquier matriz hay que dejar claro sobre qué empresa se trabaja, bajo qué supuesto, con qué método y hasta dónde llega el proyecto. Todo sigue la Guía de Administración Estratégica de la Licenciatura en Ciencias de la Informática (UPIICSA, 2026).
        </p>
        <p>
          La guía pide que el equipo declare el supuesto bajo el cual desarrolla el proyecto. La diferencia práctica entre las opciones está en <b>qué tan verificable es cada dato</b>: si la empresa existe y es pública, cada cifra del análisis se puede contrastar con una fuente.
        </p>
        <div className="doc-caption">Tabla 1.1. Comparación de los supuestos posibles para el proyecto</div>
        <Supuestos />
        <div className="doc-source">Fuente: elaboración propia con base en UPIICSA (2026).</div>
        <Sub>¿Por qué Coca-Cola FEMSA?</Sub>
        <p>Elegimos el primer supuesto y, dentro de él, a Coca-Cola FEMSA, S.A.B. de C.V. (KOF). Los criterios se ordenaron de mayor a menor peso: primero la información verificable, porque sin ella no se puede explicar e interpretar cada matriz.</p>
        <Criterios />
        <p>
          La última fila fue decisiva para nosotros como estudiantes de Ciencias de la Informática. KOF no trata la tecnología como un área de soporte: la plataforma Juntos+ funciona como administrador del negocio del tendero, con pedidos sugeridos mediante modelos de analítica y recomendaciones de venta cruzada (DPL News, 2026).
        </p>
        <Sub>Aclaración: KOF no es The Coca-Cola Company</Sub>
        <p>
          TCCC es la dueña de las marcas y quien produce y vende el concentrado; KOF es un embotellador franquiciatario: compra el concentrado a TCCC, produce, embotella, distribuye y vende en territorios definidos por contratos de embotellador (Coca-Cola FEMSA, 2026a).
        </p>
        <TcccVsKof />
        <p>Por eso, cuando el proyecto hable de «Coca-Cola» como marca nos referiremos al producto, y cuando hable de la empresa será siempre KOF, con sus ingresos, plantas, empleados y riesgos propios.</p>
      </Section>

      <Section id="c1-flujo" num="1.2" title="Diagrama de flujo del proyecto" kicker="La línea de producción">
        <p>
          El flujo sigue la lógica del modelo de David: primero se reúnen y evalúan los insumos (información y matrices EFE, EFI y MPC), después se ajustan en estrategias (FODA, PEYEA, BCG) y al final se decide, se implementa y se evalúa (David y David, 2017). <b>Toca cada etapa</b> para ver qué entra y qué sale.
        </p>
        <Flujo />
        <Callout variant="nota" title="Retroalimentación">
          El diagrama es lineal, pero el proyecto no lo es del todo. Si al evaluar descubrimos que un peso de la matriz EFE no tiene sustento, hay que regresar a las etapas 3 a 5 y recalcular lo que dependa de ese peso. Esa retroalimentación también forma parte del modelo de David.
        </Callout>
        <ReadMore label="Ver la Figura 1.1 original del documento">
          <Figure src="./media/fig-1-1-flujo-proyecto.png" caption="Figura 1.1. Diagrama de flujo del proyecto" source="Fuente: elaboración propia con base en David y David (2017) y UPIICSA (2026)." maxWidth={620} />
        </ReadMore>
      </Section>

      <Section id="c1-metodologia" num="1.3" title="Metodología" kicker="El método de la casa">
        <p>La metodología es la forma en que el equipo se organiza para que el trabajo sea completo, verificable y consistente entre capítulos. Definimos siete pasos, que se aplican en este orden.</p>
        <ol className="pasos wide">
          {PASOS.map((p, i) => (
            <Reveal as="li" key={p.t} delay={(i % 4) * 0.06}>
              <span className="paso-n">{String(i + 1).padStart(2, '0')}</span>
              <b>{p.t}</b>
              <p>{p.d}</p>
            </Reveal>
          ))}
        </ol>
        <DocTable caption="Tabla 1.3. Roles del equipo" source="Fuente: elaboración propia." columns={['Rol', 'Funciones principales']} rows={ROLES} />
        <Sub>Cinco reglas para que un dato entre al proyecto</Sub>
        <div className="reglas wide">
          {REGLAS.map((r, i) => (
            <Reveal key={i} delay={i * 0.07} className="regla">
              <span>{i + 1}</span>
              <p>{r}</p>
            </Reveal>
          ))}
        </div>
        <Sub>Jerarquía de fuentes</Sub>
        <p>Una cifra se toma de la fuente de mayor nivel que la contenga, y la prensa solo complementa.</p>
        <Piramide />
        <div className="doc-source">Tabla 1.4. Jerarquía de fuentes y tratamiento de los datos. Fuente: elaboración propia.</div>
        <Callout variant="dato" title="Ejemplo de doble verificación">
          Las 55 plantas de KOF salen tanto del 20-F (27 en México, 7 en Centroamérica, 7 en Colombia, 11 en Brasil, 2 en Argentina y 1 en Uruguay) como de la suma por país del sitio de KOF. Cuando el Informe Integrado 2025 habló de 56 plantas y más de 93,000 empleados, documentamos la discrepancia y usamos la serie más reciente y auditada: 55 plantas y más de 90,200 empleados.
        </Callout>
      </Section>

      <Section id="c1-alcance" num="1.4" title="Alcance" kicker="Hasta dónde llega la botella">
        <p>El alcance fija qué entra en el proyecto y qué no, para que el lector sepa qué esperar de cada capítulo.</p>
        <div className="alcance wide">
          <div className="alc-col yes">
            <h3>Incluye</h3>
            {ALCANCE.map(([y], i) => (
              <Reveal key={i} delay={i * 0.06} className="alc-item">
                {y}
              </Reveal>
            ))}
          </div>
          <div className="alc-col no">
            <h3>No incluye</h3>
            {ALCANCE.map(([, n], i) => (
              <Reveal key={i} delay={i * 0.06} className="alc-item">
                {n}
              </Reveal>
            ))}
          </div>
        </div>
        <div className="doc-source">Tabla 1.5. Alcance del proyecto. Fuente: elaboración propia con base en UPIICSA (2026).</div>
        <Sub>Supuestos y limitaciones</Sub>
        <div className="grid-2 wide limites">
          {LIMITES.map((l) => (
            <Reveal key={l.t} className="label-card">
              <span className="label-tag">{l.t}</span>
              <p>{l.d}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section id="c1-gantt" num="1.5" title="Cronograma: gráfica de Gantt" kicker="El plan de trabajo">
        <p>
          El plan se organiza en cuatro semanas relativas: no colocamos fechas de calendario porque dependen de la fecha de entrega. Los capítulos se escalonan y las revisiones se programan después de cada bloque, no al final, para corregir a tiempo errores que se arrastrarían. <b>Pasa el cursor por cada barra</b> para ver al responsable.
        </p>
        <Gantt />
        <p>
          Entre H2 y H4 quedan unos tres días hábiles de los cinco de la semana, y los dedicamos a revisar a propósito: en proyectos con matrices numéricas el error más frecuente es descubrir tarde que una cifra de un capítulo no coincide con la de otro.
        </p>
        <ReadMore label="Ver la Tabla 1.6 completa (plan de trabajo, entregables y responsables)">
          <DocTable compact columns={['Actividad', 'Semana', 'Entregable', 'Rol', 'Responsable']} rows={GANTT.map((g) => [g.a, g.sem, g.ent, g.rol, g.resp])} source="Fuente: elaboración propia." />
        </ReadMore>
        <BubbleList items={HITOS.map((h) => `${h.id}: ${h.long}`)} />
      </Section>
    </Chapter>
  )
}
