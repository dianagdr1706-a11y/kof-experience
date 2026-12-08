import Chapter from '../../core/Chapter.jsx'
import { Section, Callout } from '../../core/ui.jsx'

// PLACEHOLDER: this chapter is built in its own task. Replace this file (keep the meta ids stable).
export const meta = {
  id: 'conclusiones',
  stop: 9,
  roman: '',
  short: 'Conclusiones',
  title: 'Conclusiones',
  creative: 'El brindis',
  tagline: 'Lo que aprendimos al recorrer la empresa de punta a punta.',
  sections: [
    { id: 'con-texto', title: 'Conclusiones del equipo' },
    { id: 'con-quiz', title: '¿Qué tanto sabes de KOF?' },
  ],
  notes: { default: 'Conclusiones' },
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
