import { useState } from 'react'
import Chapter from '../../core/Chapter.jsx'
import { Section, Reveal, StatGrid, Callout } from '../../core/ui.jsx'
import Bottle from '../../core/Bottle.jsx'
import { Bubbles } from '../../core/Effects.jsx'
import { playBlip, playClink, playFizz } from '../../core/sound.js'
import { CON_STATS, CON_BLOQUES, QUIZ_QUESTIONS } from './data.js'
import './conclusiones.css'

export const meta = {
  id: 'conclusiones',
  stop: 9,
  roman: '',
  short: 'Conclusiones',
  title: 'Conclusiones',
  creative: 'El brindis',
  kicker: 'Cierre analítico',
  tagline: 'Lo que aprendimos al recorrer Coca-Cola FEMSA de punta a punta con evidencia pública y mirada de Ciencias de la Informática.',
  sections: [
    { id: 'con-texto', title: 'Conclusiones del equipo' },
    { id: 'con-quiz', title: '¿Qué tanto sabes de KOF?' },
  ],
  notes: {
    default: 'Conclusiones del proyecto: síntesis del modelo de David aplicado a un caso real y lecciones desde Ciencias de la Informática.',
    'con-texto': 'Tres ejes de cierre: (1) cadena lógica con EFE 3.09 y EFI 2.71, (2) escala multinacional frente a concentración e IEPS 2026, (3) Juntos+ frente al riesgo de migración ERP.',
    'con-quiz': 'Quiz interactivo de 10 preguntas con cifras verificadas del documento. La botella se llena con cada acierto y cierra con un brindis.',
  },
}

const LETTERS = ['A', 'B', 'C', 'D']

function getRank(score, total) {
  const ratio = score / total
  if (ratio >= 0.9) return { title: '¡Maestro Embotellador!', msg: 'Dominas las cifras, matrices y decisiones estratégicas de KOF de principio a fin.' }
  if (ratio >= 0.7) return { title: 'Director de Ruta 2027', msg: 'Muy sólido: tienes claros los números clave, el diagnóstico y el tablero de control.' }
  if (ratio >= 0.5) return { title: 'Analista en Planta', msg: 'Buen recorrido: ya ubicas las piezas principales del caso Coca-Cola FEMSA.' }
  return { title: 'Primer sorbo completado', msg: 'Puedes repasar los capítulos y volver a llenar la botella en un segundo intento.' }
}

function KofQuiz() {
  const [idx, setIdx] = useState(0)
  const [picked, setPicked] = useState(null)
  const [results, setResults] = useState([])
  const [done, setDone] = useState(false)
  const [toastCount, setToastCount] = useState(0)

  const total = QUIZ_QUESTIONS.length
  const score = results.filter(Boolean).length
  const q = QUIZ_QUESTIONS[idx]
  const level = score / total
  const rank = getRank(score, total)

  const choose = (optIndex) => {
    if (picked !== null) return
    setPicked(optIndex)
    const ok = optIndex === q.answer
    setResults((prev) => [...prev, ok])
    playBlip(ok ? 1.35 : 0.72)
  }

  const next = () => {
    if (idx + 1 < total) {
      setIdx(idx + 1)
      setPicked(null)
      playBlip(1.05)
    } else {
      setDone(true)
      playClink()
      playFizz()
    }
  }

  const restart = () => {
    setIdx(0)
    setPicked(null)
    setResults([])
    setDone(false)
    playBlip(1)
  }

  return (
    <div className="con-quiz wide">
      <div className="con-quiz-bottle-col">
        <Bubbles count={12} seed={42} maxSize={14} />
        <div className="con-quiz-bottle-wrap">
          <Bottle
            level={level}
            showCap={true}
            capOff={done && score >= 7}
            bubbles={score > 0}
            label="KOF"
            title={`Botella del quiz llena al ${Math.round(level * 100)}%`}
          />
        </div>
        <div className="con-quiz-score">
          {score} / {total}
        </div>
        <div className="con-quiz-sub">
          {done ? `${Math.round(level * 100)}% llena` : 'Cada acierto llena la botella'}
        </div>
      </div>

      <div className="con-quiz-body">
        {!done ? (
          <>
            <div>
              <div className="con-quiz-top">
                <span className="pill navy">
                  Pregunta {idx + 1} de {total} · {q.chapter}
                </span>
                <div className="con-quiz-dots" aria-hidden="true">
                  {QUIZ_QUESTIONS.map((item, k) => {
                    const cls =
                      k < results.length ? (results[k] ? 'ok' : 'bad') : k === idx ? 'cur' : ''
                    return <i key={item.id} className={cls} />
                  })}
                </div>
              </div>
              <h3 className="con-quiz-q">{q.question}</h3>
            </div>

            <div className="con-options">
              {q.options.map((opt, k) => {
                let stateCls = ''
                if (picked !== null) {
                  if (k === q.answer) stateCls = 'correct'
                  else if (k === picked) stateCls = 'wrong'
                }
                return (
                  <button
                    key={opt}
                    className={`con-opt ${stateCls}`}
                    disabled={picked !== null}
                    onClick={() => choose(k)}
                  >
                    <span className="con-opt-letter">{LETTERS[k]}</span>
                    <span>{opt}</span>
                  </button>
                )
              })}
            </div>

            {picked !== null && (
              <div className={`con-feedback ${picked === q.answer ? 'is-ok' : 'is-bad'}`} role="status">
                <b>{picked === q.answer ? '¡Correcto!' : 'No exactamente.'}</b> {q.explanation}
              </div>
            )}

            <div className="con-quiz-actions">
              {picked !== null && (
                <button className="btn" onClick={next}>
                  {idx + 1 < total ? 'Siguiente pregunta →' : '¡Ver resultado y brindar!'}
                </button>
              )}
            </div>
          </>
        ) : (
          <div className="con-brindis" role="status">
            <span className="pill red">¡Salud! · Quiz completado</span>
            <div className="con-clink-stage" key={toastCount} aria-hidden="true">
              <div className="con-clink-bottle left">
                <Bottle level={Math.max(0.25, level)} showCap={false} stroke="var(--red)" glass="rgba(228,30,43,0.08)" label="KOF" />
              </div>
              <div className="con-clink-bottle right">
                <Bottle level={Math.max(0.25, level)} showCap={false} stroke="var(--navy)" glass="rgba(27,54,93,0.08)" label="2027" />
              </div>
              <div className="con-clink-burst">
                {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
                  <i key={deg} style={{ '--a': `${deg}deg` }} />
                ))}
              </div>
            </div>
            <h3 className="con-rank">{rank.title}</h3>
            <p style={{ maxWidth: '46ch', margin: 0 }}>{rank.msg}</p>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'center', marginTop: 6 }}>
              <button
                className="btn"
                onClick={() => {
                  setToastCount((c) => c + 1)
                  playClink()
                  playFizz()
                }}
              >
                ¡Brindar otra vez!
              </button>
              <button className="btn ghost" onClick={restart}>
                Volver a jugar
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default function Conclusiones() {
  return (
    <Chapter meta={meta}>
      <Section id="con-texto" title="Conclusiones del equipo" kicker="Lo que deja el recorrido">
        <StatGrid items={CON_STATS} />

        <div className="con-cards wide">
          {CON_BLOQUES.map((b, i) => (
            <Reveal key={b.id} delay={i * 0.08} className="con-card">
              <span className="con-card-num" aria-hidden="true">
                {b.num}
              </span>
              <div className="eyebrow">{b.kicker}</div>
              <h3>{b.title}</h3>
              <p>{b.text}</p>
              <div className="con-badges">
                {b.badges.map((tag) => (
                  <span key={tag} className="pill">
                    {tag}
                  </span>
                ))}
              </div>
            </Reveal>
          ))}
        </div>

        <Callout variant="dato" title="Lección central para Ciencias de la Informática">
          La innovación tecnológica (Juntos+ y Advisor) genera valor competitivo rápido cuando se integra al modelo de negocio, pero exige gobernanza, pruebas rigurosas, gestión del cambio y controles de continuidad para evitar fricciones como la del ERP de 2024.
        </Callout>
      </Section>

      <Section id="con-quiz" title="¿Qué tanto sabes de KOF?" kicker="El reto de la botella">
        <p className="lead">
          Diez preguntas rápidas construidas exclusivamente con cifras verificadas del documento. Cada respuesta correcta llena un 10% la botella hasta el brindis final.
        </p>
        <KofQuiz />
      </Section>
    </Chapter>
  )
}
