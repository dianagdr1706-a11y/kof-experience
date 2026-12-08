import Chapter from '../../core/Chapter.jsx'
import { Section, Callout } from '../../core/ui.jsx'

// PLACEHOLDER: this chapter is built in its own task. Replace this file (keep the meta ids stable).
export const meta = {
  id: 'cap4',
  stop: 6,
  roman: 'IV',
  short: 'Cap. IV',
  title: 'Diseño de estrategias',
  creative: 'El laboratorio',
  kicker: 'Capítulo IV',
  tagline: 'Donde se mezclan los ingredientes del diagnóstico para crear las estrategias.',
  sections: [
    { id: 'c4-diagnostico', title: '4.2 Diagnóstico estratégico' },
    { id: 'c4-foda', title: '4.3 Estrategias FODA' },
    { id: 'c4-peyea', title: '4.4 Matriz PEYEA' },
    { id: 'c4-bcg', title: '4.5 Matriz BCG' },
    { id: 'c4-sustentabilidad', title: '4.6 Sustentabilidad' },
    { id: 'c4-jerarquia', title: '4.7 Jerarquización' },
  ],
  notes: { default: 'Diseño de estrategias' },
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
