import Chapter from '../../core/Chapter.jsx'
import { Section, Callout } from '../../core/ui.jsx'

// PLACEHOLDER: this chapter is built in its own task. Replace this file (keep the meta ids stable).
export const meta = {
  id: 'cap3',
  stop: 5,
  roman: 'III',
  short: 'Cap. III',
  title: 'Análisis del medio ambiente interno y externo',
  creative: 'Control de calidad',
  kicker: 'Capítulo III',
  tagline: 'El diagnóstico: cada matriz es una prueba de calidad a la empresa.',
  sections: [
    { id: 'c3-foda', title: '3.1 Matriz FODA' },
    { id: 'c3-efe-efi', title: '3.2 Matrices EFE y EFI' },
    { id: 'c3-mpc', title: '3.3 Perfil competitivo' },
    { id: 'c3-pestel', title: '3.4 PESTEL' },
    { id: 'c3-turbulencia', title: '3.5 Turbulencia' },
    { id: 'c3-cadena', title: 'Cadena de valor y capacidades' },
    { id: 'c3-riesgos', title: 'Riesgos' },
  ],
  notes: { default: 'Análisis del medio ambiente interno y externo' },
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
