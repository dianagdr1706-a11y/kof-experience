import Chapter from '../../core/Chapter.jsx'
import { Section, Callout } from '../../core/ui.jsx'

// PLACEHOLDER: this chapter is built in its own task. Replace this file (keep the meta ids stable).
export const meta = {
  id: 'cap6',
  stop: 8,
  roman: 'VI',
  short: 'Cap. VI',
  title: 'Implementación y evaluación de la estrategia',
  creative: 'La ruta de reparto',
  kicker: 'Capítulo VI',
  tagline: 'El camión sale a ruta: plan, recursos, tablero y correcciones.',
  sections: [
    { id: 'c6-plan', title: '6.1 Plan de implementación' },
    { id: 'c6-politicas', title: '6.2 Políticas' },
    { id: 'c6-recursos', title: '6.3 Recursos' },
    { id: 'c6-tablero', title: '6.4 Tablero de control' },
    { id: 'c6-evaluacion', title: '6.5 Evaluación y acciones correctivas' },
    { id: 'c6-riesgos', title: '6.6 Riesgos de la implementación' },
  ],
  notes: { default: 'Implementación y evaluación de la estrategia' },
}

export default function Placeholder() {
  return (
    <Chapter meta={meta}>
      {meta.sections.map((s) => (
        <Section key={s.id} id={s.id} title={s.title}>
          <Callout variant="nota">Esta parada se está construyendo.</Callout>
        </Section>
      ))}
    </Chapter>
  )
}
