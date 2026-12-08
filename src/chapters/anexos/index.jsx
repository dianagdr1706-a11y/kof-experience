import Chapter from '../../core/Chapter.jsx'
import { Section, Callout } from '../../core/ui.jsx'

// PLACEHOLDER: this chapter is built in its own task. Replace this file (keep the meta ids stable).
export const meta = {
  id: 'anexos',
  stop: 10,
  roman: '',
  short: 'Anexos',
  title: 'Anexos y fuentes',
  creative: 'La bodega',
  tagline: 'Glosario y fuentes de consulta.',
  sections: [
    { id: 'anx-glosario', title: 'Glosario de términos' },
    { id: 'anx-fuentes', title: 'Fuentes de consulta' },
  ],
  notes: { default: 'Anexos y fuentes' },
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
