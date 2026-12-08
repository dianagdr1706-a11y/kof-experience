import Chapter from '../../core/Chapter.jsx'
import { Section, Callout } from '../../core/ui.jsx'

// PLACEHOLDER: this chapter is built in its own task. Replace this file (keep the meta ids stable).
export const meta = {
  id: 'cap5',
  stop: 7,
  roman: 'V',
  short: 'Cap. V',
  title: 'Construcción de escenarios',
  creative: 'Tres botellas',
  kicker: 'Capítulo V',
  tagline: 'Pésimo, real y óptimo: tres botellas para 2027.',
  sections: [
    { id: 'c5-premisas', title: '5.1 Premisas del entorno' },
    { id: 'c5-hipotesis', title: '5.2 Hipótesis estratégica' },
    { id: 'c5-objetivos', title: '5.3 Objetivos 2030' },
    { id: 'c5-kpi', title: '5.4 Objetivos y KPI 2027' },
    { id: 'c5-escenarios', title: '5.5 Escenarios 2027' },
    { id: 'c5-alertas', title: '5.6 Señales de alerta' },
  ],
  notes: { default: 'Construcción de escenarios' },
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
