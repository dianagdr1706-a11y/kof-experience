import Chapter from '../../core/Chapter.jsx'
import { Section, Callout } from '../../core/ui.jsx'

// PLACEHOLDER: this chapter is built in its own task. Replace this file (keep the meta ids stable).
export const meta = {
  id: 'cap2',
  stop: 4,
  roman: 'II',
  short: 'Cap. II',
  title: 'La organización – empresa',
  creative: 'La planta',
  kicker: 'Capítulo II',
  tagline: 'Cómo nació, qué es y dónde opera el mayor embotellador franquiciatario de Coca-Cola del mundo.',
  sections: [
    { id: 'c2-historia', title: '2.1 Historia' },
    { id: 'c2-descripcion', title: '2.2 Descripción de la empresa' },
    { id: 'c2-filosofia', title: '2.3 Filosofía' },
    { id: 'c2-organigrama', title: '2.4 Organigrama' },
    { id: 'c2-modelo', title: '2.5 Modelo de administración estratégica' },
  ],
  notes: { default: 'La organización – empresa' },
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
