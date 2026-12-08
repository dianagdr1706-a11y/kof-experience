import { useMemo, useState } from 'react'
import Chapter from '../../core/Chapter.jsx'
import { Section, Sub, Reveal, DocTable, Callout, ReadMore, FlipCard } from '../../core/ui.jsx'
import { playBlip } from '../../core/sound.js'
import {
  PLAN_ESTRATEGIAS,
  CRONOGRAMA_2027,
  POLITICAS,
  RECURSOS,
  TABLERO_KPIS,
  ACCIONES_CORRECTIVAS,
  EVALUACION_ACTIVIDADES,
  RIESGOS_IMPLEMENTACION,
  HORIZONTES_CIERRE,
} from './data.js'
import './cap6.css'

export const meta = {
  id: 'cap6',
  stop: 8,
  roman: 'VI',
  short: 'Cap. VI',
  title: 'Implementación y evaluación de la estrategia',
  creative: 'La ruta 2027',
  kicker: 'Capítulo VI',
  tagline: 'El camión sale a ruta: plan hipotético 2027, políticas, cajas de recursos, tablero con semáforo y acciones correctivas.',
  sections: [
    { id: 'c6-plan', title: '6.1 Plan de implementación' },
    { id: 'c6-politicas', title: '6.2 Políticas de implementación' },
    { id: 'c6-recursos', title: '6.3 Recursos' },
    { id: 'c6-tablero', title: '6.4 Tablero de control' },
    { id: 'c6-evaluacion', title: '6.5 Evaluación y acciones correctivas' },
    { id: 'c6-riesgos', title: '6.6 Riesgos de la implementación' },
    { id: 'c6-conclusion', title: '6.7 Conclusión del capítulo' },
  ],
  notes: {
    default: 'Capítulo VI: plan hipotético de implementación y evaluación. Recalcar desde el inicio que KOF no ha adoptado estas estrategias.',
    'c6-plan': 'Ocho estrategias en el orden de prioridad de la sección 4.7 y cronograma de arranque 2027 en cuatro trimestres. Mover el camión por 1T27 a 4T27.',
    'c6-politicas': 'Siete reglas de decisión: disciplina de capital, margen EBITDA ≥ 19%, analítica Juntos+, control ERP, vencimientos contractuales, sustentabilidad y relación laboral.',
    'c6-recursos': 'Cinco tipos de recursos en cajas apiladas. Destacar la reasignación de capex (supuesto del equipo) y el tramo de control de 11 reportes directos.',
    'c6-tablero': 'Tablero de 8 indicadores con semáforo (umbrales propuestos por el equipo). Cambiar estados para simular desviaciones y mostrar las acciones correctivas.',
    'c6-evaluacion': 'Tres actividades de David: revisar EFE/EFI cada semestre, medir desempeño y ejecutar la Tabla 6.5 de acciones correctivas.',
    'c6-riesgos': 'Tres riesgos de implementación: sobrecarga por tramo de control, calidad de datos en Juntos+ y aval de TCCC o FEMSA.',
    'c6-conclusion': 'Implementación gradual en tres fases para responder a una turbulencia del entorno de 3.60 sobre 5.',
  },
}

function DeliveryTruckSvg() {
  return (
    <svg viewBox="0 0 120 62" aria-hidden="true">
      <rect x="6" y="10" width="70" height="36" rx="6" fill="var(--red)" stroke="#fff" strokeWidth="2" />
      <path d="M12,26 Q38,14 70,28" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" opacity="0.9" />
      <text x="41" y="40" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="900" fontFamily="var(--font)">
        KOF 27
      </text>
      <path d="M76,18 L99,18 L112,31 L112,46 L76,46 Z" fill="var(--red-deep)" stroke="#fff" strokeWidth="2" strokeLinejoin="round" />
      <path d="M81,22 L96,22 L105,31 L81,31 Z" fill="#dff2ff" opacity="0.92" />
      <rect x="108" y="37" width="5" height="4" rx="1" fill="var(--warn)" />
      <circle cx="26" cy="48" r="9" fill="#1d1d1f" stroke="#fff" strokeWidth="2.5" />
      <circle cx="26" cy="48" r="3.5" fill="#d9dde3" />
      <circle cx="92" cy="48" r="9" fill="#1d1d1f" stroke="#fff" strokeWidth="2.5" />
      <circle cx="92" cy="48" r="3.5" fill="#d9dde3" />
    </svg>
  )
}

function Ruta2027() {
  const [step, setStep] = useState(0)
  const current = CRONOGRAMA_2027[step]
  const positions = [10, 36.6, 63.3, 90]
  const pct = positions[step]

  const selectStop = (idx) => {
    setStep(idx)
    playBlip(1 + idx * 0.1)
  }

  return (
    <div className="c6-route wide">
      <div className="c6-route-stage">
        <div className="eyebrow">Cronograma interactivo de arranque · 2027 (plan hipotético)</div>
        <div className="c6-road-wrap">
          <div className="c6-road-asphalt" />
          <div className="c6-road-progress" style={{ width: `${pct}%` }} />
          <div className="c6-truck" style={{ left: `${pct}%` }}>
            <DeliveryTruckSvg />
          </div>
          <ol className="c6-stops">
            {CRONOGRAMA_2027.map((q, idx) => (
              <li
                key={q.id}
                style={{ left: `${positions[idx]}%` }}
                className={`${idx === step ? 'active' : ''} ${idx < step ? 'passed' : ''}`}
              >
                <button onClick={() => selectStop(idx)} aria-current={idx === step ? 'step' : undefined}>
                  <span className="c6-stop-pin">{q.quarter}</span>
                  <span className="c6-stop-sub">{q.title}</span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <div className="c6-route-body" key={current.id}>
        <div className="c6-route-head">
          <div>
            <span className="pill red">{current.quarter} · {current.subtitle}</span>
            <h3>{current.title}</h3>
            <p>{current.summary}</p>
          </div>
          <span className="pill navy">{current.actions.length} acciones clave</span>
        </div>

        <div className="c6-cargo">
          {current.actions.map((a, idx) => (
            <div key={a.text} className="c6-cargo-box" style={{ animationDelay: `${idx * 0.06}s` }}>
              <span className="pill">{a.tag}</span>
              <p>{a.text}</p>
            </div>
          ))}
        </div>

        <div className="c6-route-nav">
          <button className="btn ghost" disabled={step === 0} onClick={() => selectStop(step - 1)}>
            ← Trimestre anterior
          </button>
          <small className="muted">Parada {step + 1} de {CRONOGRAMA_2027.length}</small>
          <button className="btn" disabled={step === CRONOGRAMA_2027.length - 1} onClick={() => selectStop(step + 1)}>
            Siguiente trimestre →
          </button>
        </div>
      </div>
    </div>
  )
}

function PlanEstrategias() {
  const [fase, setFase] = useState('todas')
  const filters = [
    { id: 'todas', label: 'Todas (8)' },
    { id: '2027', label: 'Arranque 2027' },
    { id: '2027-2028', label: 'ERP y planta (2027–2028)' },
    { id: '2027-2030', label: 'Horizonte 2027–2030' },
    { id: '2028+', label: '2028 en adelante' },
  ]
  const rows = useMemo(() => {
    const list = fase === 'todas' ? PLAN_ESTRATEGIAS : PLAN_ESTRATEGIAS.filter((e) => e.fase === fase)
    return list.map((e) => [
      String(e.num),
      `${e.code} ${e.name}`,
      e.responsable,
      e.plazo,
      e.recurso,
    ])
  }, [fase])

  return (
    <div className="wide">
      <div className="c6-filter-row" role="group" aria-label="Filtrar estrategias por plazo">
        {filters.map((f) => (
          <button
            key={f.id}
            className={`c6-chip ${fase === f.id ? 'active' : ''}`}
            onClick={() => {
              setFase(f.id)
              playBlip(1.05)
            }}
          >
            {f.label}
          </button>
        ))}
      </div>
      <DocTable
        caption="Tabla 6.1. Plan de implementación por estrategia"
        source="Fuente: elaboración propia con base en las secciones 2.4 y 4.7."
        columns={['N.º', 'Estrategia', 'Responsable (rol)', 'Plazo', 'Recurso principal']}
        rows={rows}
        numeric={[0]}
        highlight={(r) => r[0] === '1'}
      />
    </div>
  )
}

function CajasRecursos() {
  const [selected, setSelected] = useState(0)
  const active = RECURSOS[selected]

  return (
    <div className="c6-crates-wrap wide">
      <div className="c6-crate-stack" role="listbox" aria-label="Cajas de recursos del plan">
        {RECURSOS.map((r, idx) => (
          <button
            key={r.id}
            role="option"
            aria-selected={selected === idx}
            className={`c6-crate tone-${r.tone} ${selected === idx ? 'active' : ''}`}
            onClick={() => {
              setSelected(idx)
              playBlip(0.95 + idx * 0.08)
            }}
          >
            <span>
              <small style={{ display: 'block', opacity: 0.8, fontSize: '0.68rem', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
                Caja {idx + 1}
              </small>
              {r.tipo}
            </span>
            <span className="c6-crate-slots" aria-hidden="true">
              <i />
              <i />
              <i />
              <i />
            </span>
          </button>
        ))}
      </div>

      <div className="c6-crate-detail" key={active.id}>
        <span className="eyebrow">Recurso {active.tipo}</span>
        <div className="c6-crate-metric">{active.metric}</div>
        <small className="muted">{active.metricNote}</small>
        <h3>{active.recurso}</h3>
        <div className="c6-crate-obs">
          <b>Observación del plan:</b> {active.observacion}
        </div>
      </div>
    </div>
  )
}

const DEFAULT_STATES = Object.fromEntries(TABLERO_KPIS.map((k) => [k.id, 'verde']))
const PRESET_IEPS = {
  ...DEFAULT_STATES,
  ebitda: 'rojo',
  ingresos: 'amarillo',
  volumen: 'rojo',
  'no-refrescos': 'amarillo',
}
const PRESET_OPERATIVO = {
  ...DEFAULT_STATES,
  flujo: 'rojo',
  agua: 'rojo',
  rpet: 'amarillo',
  juntos: 'amarillo',
}

function TableroControl() {
  const [states, setStates] = useState(DEFAULT_STATES)

  const counts = useMemo(() => {
    const vals = Object.values(states)
    return {
      verde: vals.filter((v) => v === 'verde').length,
      amarillo: vals.filter((v) => v === 'amarillo').length,
      rojo: vals.filter((v) => v === 'rojo').length,
    }
  }, [states])

  const alerts = useMemo(() => {
    const redMap = new Map()
    const watchList = []
    TABLERO_KPIS.forEach((k) => {
      const st = states[k.id]
      if (st === 'amarillo') {
        watchList.push(k)
      } else if (st === 'rojo') {
        const corr = k.correctiveId ? ACCIONES_CORRECTIVAS.find((a) => a.id === k.correctiveId) : null
        if (corr) {
          const prev = redMap.get(corr.id)
          const kpis = prev ? [...prev.kpis, k.indicador] : [k.indicador]
          redMap.set(corr.id, { ...corr, kpis })
        } else if (k.redNote) {
          redMap.set(`kpi-${k.id}`, {
            id: `kpi-${k.id}`,
            desviacion: `${k.indicador} en rojo (${k.rojo})`,
            causa: 'Desviación respecto a la meta 2027',
            accion: k.redNote,
            responsable: k.responsable,
            kpis: [k.indicador],
          })
        }
      }
    })
    return { red: Array.from(redMap.values()), watch: watchList }
  }, [states])

  const setKpi = (id, val) => {
    setStates((s) => ({ ...s, [id]: val }))
    playBlip(val === 'verde' ? 1.25 : val === 'amarillo' ? 1.0 : 0.78)
  }

  return (
    <div className="c6-dash wide">
      <div className="c6-dash-top">
        <div className="c6-dash-counts" aria-live="polite">
          <span className="c6-light-pill">
            <i className="c6-dot verde" /> {counts.verde} en verde
          </span>
          <span className="c6-light-pill">
            <i className="c6-dot amarillo" /> {counts.amarillo} en amarillo
          </span>
          <span className="c6-light-pill">
            <i className="c6-dot rojo" /> {counts.rojo} en rojo
          </span>
        </div>

        <div className="c6-presets">
          <button className="c6-chip" onClick={() => (setStates(DEFAULT_STATES), playBlip(1.2))}>
            Todo en verde
          </button>
          <button className="c6-chip" onClick={() => (setStates(PRESET_IEPS), playBlip(0.85))}>
            Simular presión IEPS
          </button>
          <button className="c6-chip" onClick={() => (setStates(PRESET_OPERATIVO), playBlip(0.85))}>
            Simular alerta ERP y agua
          </button>
        </div>
      </div>

      <div className="c6-kpi-grid">
        {TABLERO_KPIS.map((k) => {
          const st = states[k.id]
          return (
            <div key={k.id} className={`c6-kpi state-${st}`}>
              <div className="c6-kpi-head">
                <b>{k.indicador}</b>
                <span className="pill">{k.frecuencia}</span>
              </div>
              <div className="c6-kpi-meta">
                <span>
                  Meta 2027: <span className="c6-kpi-target">{k.meta}</span>
                </span>
                <span>{k.responsable}</span>
              </div>
              <div className="c6-traffic" role="group" aria-label={`Simular semáforo de ${k.indicador}`}>
                <button
                  className={st === 'verde' ? 'on-verde' : ''}
                  aria-pressed={st === 'verde'}
                  onClick={() => setKpi(k.id, 'verde')}
                >
                  <span>Verde</span>
                  <small>{k.verde}</small>
                </button>
                <button
                  className={st === 'amarillo' ? 'on-amarillo' : ''}
                  aria-pressed={st === 'amarillo'}
                  onClick={() => setKpi(k.id, 'amarillo')}
                >
                  <span>Amarillo</span>
                  <small>{k.amarillo}</small>
                </button>
                <button
                  className={st === 'rojo' ? 'on-rojo' : ''}
                  aria-pressed={st === 'rojo'}
                  onClick={() => setKpi(k.id, 'rojo')}
                >
                  <span>Rojo</span>
                  <small>{k.rojo}</small>
                </button>
              </div>
            </div>
          )
        })}
      </div>

      <div className={`c6-alerts ${counts.rojo > 0 ? 'has-red' : ''}`} aria-live="polite">
        <div className="eyebrow">
          {alerts.red.length === 0 && alerts.watch.length === 0
            ? 'Estado del tablero: dentro de meta'
            : alerts.red.length > 0
              ? `Acciones correctivas activadas por indicadores en rojo (${alerts.red.length})`
              : `Indicadores en vigilancia preventiva (${alerts.watch.length})`}
        </div>
        {alerts.red.length === 0 && alerts.watch.length === 0 ? (
          <p style={{ margin: '6px 0 0', fontSize: '0.9rem' }}>
            Todos los indicadores están en franja verde. Toca <b>Amarillo</b> (vigilancia preventiva) o <b>Rojo</b> (umbral crítico) en cualquier indicador para simular el tablero.
          </p>
        ) : (
          <ul className="c6-alert-list">
            {alerts.red.map((t) => (
              <li key={t.id} className="c6-alert-item">
                <b>{t.desviacion}</b> · <span className="muted">Indicador en rojo: {t.kpis.join(', ')}</span>
                <p>
                  <b>Causa probable (Tabla 6.5):</b> {t.causa}. <b>Acción sugerida:</b> {t.accion}. <b>Responsable:</b> {t.responsable}.
                </p>
              </li>
            ))}
            {alerts.watch.map((k) => (
              <li key={k.id} className="c6-alert-item is-warn">
                <b>{k.indicador} en amarillo ({k.amarillo})</b> · <span className="muted">Meta 2027: {k.meta} · {k.responsable}</span>
                <p>
                  Vigilancia preventiva: todavía no cruza el umbral rojo ({k.rojo}); revisar tendencia trimestral antes de activar medidas correctivas.
                </p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}

export default function Cap6() {
  return (
    <Chapter meta={meta}>
      <Section id="c6-plan" num="6.1" title="Plan de implementación" kicker="La salida a ruta">
        <Callout variant="alerta" title="Plan hipotético">
          Se trata de un plan hipotético: KOF no ha adoptado estas estrategias y no hay resultados observados. Siguiendo el modelo de David, la implementación convierte las estrategias en políticas, recursos y responsables, y la evaluación revisa los factores internos y externos, mide el desempeño y toma acciones correctivas (David y David, 2017).
        </Callout>

        <p className="lead">
          Se implementan las ocho estrategias en el orden de prioridad de la sección 4.7. Los responsables se asignan por rol de la alta dirección (sección 2.4), porque la estructura combina funciones con operaciones por país.
        </p>

        <PlanEstrategias />

        <Sub>Cronograma de arranque 2027: el camión en ruta</Sub>
        <p>
          El arranque de 2027 se divide en cuatro paradas trimestrales. <b>Selecciona cada trimestre</b> para mover el camión y descargar las acciones clave de la Tabla 6.2.
        </p>

        <Ruta2027 />

        <ReadMore label="Ver la Tabla 6.2 completa (cronograma de arranque 2027)">
          <DocTable
            caption="Tabla 6.2. Cronograma de arranque de la implementación (2027)"
            source="Fuente: elaboración propia."
            columns={['Trimestre', 'Acciones clave']}
            rows={CRONOGRAMA_2027.map((q) => [q.quarter, q.raw])}
          />
        </ReadMore>
      </Section>

      <Section id="c6-politicas" num="6.2" title="Políticas de implementación" kicker="Reglas de manejo">
        <p>Las políticas fijan las reglas con las que se tomarán las decisiones durante la implementación:</p>
        <div className="c6-policies wide">
          {POLITICAS.map((p, i) => (
            <Reveal key={p.num} delay={i * 0.05} className="c6-policy">
              <div className="c6-policy-top">
                <span className="c6-cap-num">{p.num}</span>
                <span className="pill">{p.badge}</span>
              </div>
              <h4>{p.title}</h4>
              <p>{p.text}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section id="c6-recursos" num="6.3" title="Recursos" kicker="La carga del camión">
        <p>
          La ejecución del plan hipotético se apoya en cinco bloques de recursos ya presentes en la operación de KOF. <b>Toca cada caja apilada</b> para revisar el detalle y los supuestos del equipo.
        </p>

        <CajasRecursos />

        <ReadMore label="Ver la Tabla 6.3 completa (recursos necesarios para la implementación)">
          <DocTable
            caption="Tabla 6.3. Recursos necesarios para la implementación"
            source="Fuente: elaboración propia con base en Coca-Cola FEMSA (2026a, 2026c) y el Capítulo II."
            columns={['Tipo', 'Recurso', 'Observación']}
            rows={RECURSOS.map((r) => [r.tipo, r.recurso, r.observacion])}
          />
        </ReadMore>
      </Section>

      <Section id="c6-tablero" num="6.4" title="Tablero de control" kicker="El semáforo 2027">
        <p>
          El tablero se revisa cada trimestre con los reportes de KOF como fuente. El semáforo compara el resultado con la meta del Capítulo V. <b>Cambia el estado de cada indicador</b> para simular desviaciones y consultar de inmediato la acción correctiva correspondiente.
        </p>

        <TableroControl />

        <div className="doc-source">
          Tabla 6.4. Tablero de control con semáforo. Fuente: elaboración propia. Los umbrales son propuesta del equipo.
        </div>

        <ReadMore label="Ver la Tabla 6.4 completa en formato tabular">
          <DocTable
            compact
            caption="Tabla 6.4. Tablero de control con semáforo"
            source="Fuente: elaboración propia. Los umbrales son propuesta del equipo."
            columns={['Indicador (frecuencia)', 'Meta 2027', 'Verde', 'Amarillo', 'Rojo', 'Responsable']}
            rows={TABLERO_KPIS.map((k) => [
              `${k.indicador} (${k.frecuencia.toLowerCase()})`,
              k.meta,
              k.verde,
              k.amarillo,
              k.rojo,
              k.responsable,
            ])}
          />
        </ReadMore>
      </Section>

      <Section id="c6-evaluacion" num="6.5" title="Evaluación y acciones correctivas" kicker="Ajuste en marcha">
        <p>La evaluación sigue las tres actividades del modelo de David (David y David, 2017):</p>

        <div className="c6-eval-grid wide">
          {EVALUACION_ACTIVIDADES.map((a, i) => (
            <Reveal key={a.step} delay={i * 0.08} className="c6-eval-card">
              <span className="c6-eval-num">{a.step}</span>
              <h4>{a.title}</h4>
              <p>{a.text}</p>
            </Reveal>
          ))}
        </div>

        <DocTable
          caption="Tabla 6.5. Acciones correctivas según la desviación detectada"
          source="Fuente: elaboración propia con base en la Tabla 3.8 y el Capítulo V."
          columns={['Desviación detectada', 'Causa probable', 'Acción correctiva', 'Responsable']}
          rows={ACCIONES_CORRECTIVAS.map((a) => [a.desviacion, a.causa, a.accion, a.responsable])}
        />
      </Section>

      <Section id="c6-riesgos" num="6.6" title="Riesgos de la implementación" kicker="Curvas en la ruta">
        <p>
          Los riesgos del plan se relacionan con los de la Tabla 3.8. <b>Toca cada tarjeta</b> para ver cómo se mitiga cada riesgo dentro de las políticas y la secuencia del capítulo.
        </p>

        <div className="c6-risks wide">
          {RIESGOS_IMPLEMENTACION.map((r, i) => (
            <Reveal key={r.id} delay={i * 0.08}>
              <FlipCard
                height={260}
                front={
                  <>
                    <span className="pill red">{r.link}</span>
                    <h4>{r.title}</h4>
                    <p>{r.riesgo}</p>
                    <small>Toca para ver la mitigación</small>
                  </>
                }
                back={
                  <>
                    <b>Cómo se mitiga</b>
                    <p>{r.mitigacion}</p>
                  </>
                }
              />
            </Reveal>
          ))}
        </div>
      </Section>

      <Section id="c6-conclusion" num="6.7" title="Conclusión del capítulo" kicker="Cierre de ruta">
        <p className="lead">
          La implementación propuesta es gradual: primero se protege el margen y se estabiliza la operación (2027), después se diversifica el portafolio y se profundiza Juntos+, y al final se evalúan las alianzas y una mayor diversificación geográfica.
        </p>

        <div className="c6-horizontes wide">
          {HORIZONTES_CIERRE.map((h, i) => (
            <Reveal key={h.etapa} delay={i * 0.08} className="c6-horizonte">
              <div className="eyebrow">{h.etapa}</div>
              <p>{h.foco}</p>
            </Reveal>
          ))}
        </div>

        <Callout variant="dato" title="Adaptación a un entorno turbulento">
          Con el tablero y las acciones correctivas el plan puede ajustarse a medida que cambie el entorno, que es lo que exige un nivel de turbulencia de 3.60 sobre 5.
        </Callout>
      </Section>
    </Chapter>
  )
}
