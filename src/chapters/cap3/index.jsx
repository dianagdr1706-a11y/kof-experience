import Chapter from '../../core/Chapter.jsx'
import { Section, Sub, Reveal, Figure, DocTable, Callout, ReadMore, Tabs, StatGrid, BubbleList } from '../../core/ui.jsx'
import { scrollToId } from '../../core/scroll.js'
import { MatrixLab, Aprovechamiento, FodaQuadrants, HeadToHead, PestelBottles, Turbulencia, Conveyor, SpanOfControl, RiskLab, CapIcon } from './widgets.jsx'
import {
  FODA_ITEMS,
  FODA_INTRO,
  EFE,
  EFI,
  EFE_TEXT,
  EFI_TEXT,
  MPC,
  MPC_TEXT,
  PESTEL,
  PESTEL_TEXT,
  TURB_TEXT,
  TURB_DIM,
  CADENA,
  CADENA_TEXT,
  CAPACIDADES,
  COMPETENCIAS,
  CAP_TEXT,
  DIRECTIVAS,
  DIR_TEXT,
  RIESGOS,
  RIESGOS_TEXT,
} from './data.js'
import './cap3.css'

export const meta = {
  id: 'cap3',
  stop: 5,
  roman: 'III',
  short: 'Cap. III',
  title: 'Análisis del medio ambiente interno y externo',
  creative: 'El laboratorio de calidad',
  kicker: 'Capítulo III',
  tagline: 'El diagnóstico: cada matriz es una prueba de calidad a la empresa, por dentro y por fuera.',
  sections: [
    { id: 'c3-tablero', title: 'Hoja de control de calidad' },
    { id: 'c3-foda', title: '3.1 Matriz FODA' },
    { id: 'c3-efe-efi', title: '3.2 Matrices EFE y EFI' },
    { id: 'c3-mpc', title: '3.3 Perfil competitivo (MPC)' },
    { id: 'c3-pestel', title: '3.4 Análisis PESTEL' },
    { id: 'c3-turbulencia', title: '3.5 Nivel de turbulencia' },
    { id: 'c3-cadena', title: '3.6 Cadena de valor' },
    { id: 'c3-capacidades', title: '3.7 Capacidades y competencias' },
    { id: 'c3-directivas', title: '3.8 Competencias directivas' },
    { id: 'c3-riesgos', title: '3.9 Riesgos de la organización' },
  ],
  notes: {
    default: 'Capítulo III: el laboratorio de calidad. Auditoría externa e interna de KOF: FODA, EFE 3.09, EFI 2.71, MPC 3.82, PESTEL, turbulencia 3.60, cadena de valor y riesgos R1–R6.',
    'c3-tablero': 'Resumen del diagnóstico antes de entrar: EFE 3.09 y EFI 2.71 superan el promedio 2.50; KOF encabeza la MPC; turbulencia 3.60 (cerca del nivel 4); 4 de 6 riesgos en nivel alto o crítico.',
    'c3-foda': 'Voltear las cuatro corcholatas: 6 fortalezas, 3 debilidades, 5 oportunidades y 3 amenazas. Destacar escala, Juntos+ y la amenaza fiscal del IEPS.',
    'c3-efe-efi': 'Dos relojes: EFE 3.09 (+0.59 sobre 2.50) y EFI 2.71 (+0.21). Activar «ver cada factor» y tocar A1 (IEPS, peso 0.15) y D1 (refrescos, calificación 1). Oportunidades se aprovechan 91.1%, amenazas solo 64.4%.',
    'c3-mpc': 'Cara a cara: KOF 3.82 vs. Arca Continental 3.75 (solo 0.07 de diferencia) y GEPP 3.38. Única desventaja de KOF: diversificación de categorías (calificación 3 vs. 4).',
    'c3-pestel': 'Seis botellas, seis etiquetas. Tres amenazas altas (político, económico, legal), dos mixtos (social, ecológico) y una oportunidad alta (tecnológico). En legal: IEPS 3.0818 y 1.50 pesos por litro.',
    'c3-turbulencia': 'Termómetro de Ansoff: (4+4+4+3+3)/5 = 3.60, entorno cercano al nivel 4 (discontinuo). El simulador es solo ilustrativo; restaurar valores del documento al terminar.',
    'c3-cadena': 'Banda transportadora de Porter: tocar cada estación. El mayor margen está entre operaciones, logística de salida y ventas digitales; tres puntos de presión: concentrado de TCCC, fletes al sureste y ERP.',
    'c3-capacidades': 'Cuatro capacidades estructurales y cuatro competencias organizativas. Hallazgo: la ventaja pasa de física a híbrida (escala + analítica), pero el ERP mostró el costo de modernizar sistemas internos.',
    'c3-directivas': 'Equipo de 12 directivos, 8 llegaron en 2023 o después; 11 reportes directos al CEO. Cinco competencias directivas con su reto actual.',
    'c3-riesgos': 'Mapa de calor P × I. R1 es crítico (25): IEPS + 74.7% de refrescos. Después R2 (20), R3 y R4 (16). R5 tiene impacto máximo pero probabilidad baja. Esto alimenta las estrategias del Capítulo IV.',
  },
}

const FODA_META = [
  { k: 'F', name: 'Fortalezas', axis: 'Interno · positivo' },
  { k: 'D', name: 'Debilidades', axis: 'Interno · negativo' },
  { k: 'O', name: 'Oportunidades', axis: 'Externo · positivo' },
  { k: 'A', name: 'Amenazas', axis: 'Externo · negativo' },
]
const QUADS = FODA_META.map((q, i) => ({ ...q, items: FODA_ITEMS[i] }))

const f2 = (n) => n.toFixed(2)
const matrixRows = (m) => m.groups.flatMap((g) => [[<b key="g">{g.name.toUpperCase()}</b>, '', '', '', ''], ...g.factors.map((f) => [f.k, f.f, f2(f.w), f.r, f2(f.s)]), ['', `Subtotal de ${g.name}`, f2(g.w), '—', f2(g.s)]])

const PESTEL_EXTRAS = [
  [],
  [
    { v: '10.4%', l: 'crecimiento de ingresos 9M26 sin efectos de conversión' },
    { v: '6.2%', l: 'crecimiento de ingresos 9M26 reportado' },
  ],
  [{ v: '74.7%', l: 'del volumen 2025 fueron refrescos' }],
  [
    { v: '>1.3 M', l: 'usuarios activos mensuales de Juntos+ (2025)' },
    { v: '2024', l: 'migración del sistema ERP' },
  ],
  [
    { v: '1.35 L', l: 'de agua por litro de bebida (2025)' },
    { v: '87%', l: 'electricidad renovable' },
    { v: '27%', l: 'resina reciclada en envases PET' },
  ],
  [
    { v: 'Ps. 3.0818', l: 'por litro: bebidas con azúcares añadidos (IEPS 2026)' },
    { v: 'Ps. 1.50', l: 'por litro: bebidas con edulcorantes añadidos' },
    { v: 'NOM-051', l: 'etiquetado de alimentos y bebidas preenvasados' },
  ],
]

const LEVELS = [
  { n: 'Repetitivo', d: 'Entorno repetitivo, caracterizado por condiciones estables y predecibles.' },
  { n: 'Expansivo', d: 'Entorno expansivo, con cambios graduales que pueden anticiparse.' },
  { n: 'Cambiante', d: 'Entorno cambiante, donde las modificaciones ocurren con mayor frecuencia y requieren adaptación.' },
  { n: 'Discontinuo', d: 'Entorno discontinuo, caracterizado por transformaciones importantes que todavía pueden anticiparse parcialmente.' },
  { n: 'Sorpresivo', d: 'Entorno sorpresivo, con cambios inesperados y difíciles de prever.' },
]

const CONTROL = [
  { t: 'Matriz EFE', r: '3.09', v: 'Supera el promedio de 2.50 por 0.59', to: 'c3-efe-efi', ok: true },
  { t: 'Matriz EFI', r: '2.71', v: 'Supera el promedio de 2.50 por 0.21', to: 'c3-efe-efi', ok: true },
  { t: 'Perfil competitivo', r: '3.82', v: 'Primer lugar frente a Arca Continental (3.75) y GEPP (3.38)', to: 'c3-mpc', ok: true },
  { t: 'Turbulencia (Ansoff)', r: '3.60', v: 'Entorno de turbulencia alta, cercano al nivel 4', to: 'c3-turbulencia', ok: false },
  { t: 'Riesgos R1–R6', r: '4 de 6', v: 'Riesgos con exposición alta o crítica (15 puntos o más)', to: 'c3-riesgos', ok: false },
]

function Paras({ list }) {
  return list.map((t, i) => <p key={i}>{t}</p>)
}

export default function Cap3() {
  return (
    <Chapter meta={meta}>
      <Section id="c3-tablero" title="Hoja de control de calidad" kicker="Antes de abrir el laboratorio">
        <p className="lead">
          En una planta embotelladora ninguna botella sale sin pasar por el laboratorio de calidad. Este capítulo hace lo mismo con Coca-Cola FEMSA: la somete a nueve pruebas, por dentro (fortalezas, debilidades, cadena de valor, capacidades) y por fuera (oportunidades, amenazas, competidores, entorno y riesgos).
        </p>
        <p>
          En el modelo de David, el Capítulo III corresponde a la <b>formulación, etapa 1 (insumos): auditorías externa e interna</b>. Sus productos son EFE, EFI, MPC, FODA (diagnóstico), PESTEL, turbulencia, cadena de valor y riesgos, que después alimentan las estrategias del Capítulo IV (Tabla 2.14).
        </p>
        <StatGrid
          items={[
            { value: 3.09, decimals: 2, label: 'Matriz EFE', note: 'escala 1.00 a 4.00' },
            { value: 2.71, decimals: 2, label: 'Matriz EFI', note: 'escala 1.00 a 4.00' },
            { value: 3.82, decimals: 2, label: 'Perfil competitivo de KOF', note: 'primer lugar de tres' },
            { value: 3.6, decimals: 2, label: 'Nivel de turbulencia', note: 'de 5 (modelo de Ansoff)' },
          ]}
        />
        <div className="c3-control wide">
          <div className="c3-control-head">
            <span>Prueba</span>
            <span>Resultado</span>
            <span>Lectura</span>
          </div>
          {CONTROL.map((c, i) => (
            <Reveal key={c.t} delay={i * 0.07}>
              <button className="c3-control-row" onClick={() => scrollToId(c.to)}>
                <span className="c3-control-t">
                  <span className="c3-tube" aria-hidden="true">
                    <i style={{ '--lv': `${40 + i * 12}%` }} />
                  </span>
                  {c.t}
                </span>
                <b>{c.r}</b>
                <span>{c.v}</span>
                <span className={`c3-stamp ${c.ok ? 'ok' : 'warn'}`}>{c.ok ? 'Arriba del promedio' : 'Vigilar'}</span>
              </button>
            </Reveal>
          ))}
        </div>
        <Callout variant="nota" title="Quién hizo cada prueba">
          Según el cronograma del Capítulo I: Santiago Arroyo Karol Mariana (FODA, EFE, EFI); Testa López Jorge Luis (MPC, PESTEL, turbulencia); Mendoza Jacobo Erick Abner (cadena de valor, capacidades, competencias y riesgos).
        </Callout>
        <Callout variant="alerta" title="Numeración">
          En el documento Word las secciones de cadena de valor, capacidades, competencias directivas y riesgos aparecen numeradas 3.5 a 3.8, igual que la turbulencia. Aquí se ordenan como 3.6 a 3.9 para que el índice no repita números; las tablas y figuras conservan su número original.
        </Callout>
      </Section>

      <Section id="c3-foda" num="3.1" title="Matriz FODA" kicker="Prueba 1 · las cuatro corcholatas">
        <p>{FODA_INTRO}</p>
        <p>
          <b>Toca cada corcholata</b> para destaparla y ver sus factores. Arriba lo interno (lo que KOF controla), abajo lo externo (lo que le pasa alrededor).
        </p>
        <FodaQuadrants quads={QUADS} />
        <Sub>Cada factor, como lo describe el documento</Sub>
        <Tabs
          className="c3-foda-tabs"
          items={QUADS.map((q) => ({
            id: q.k,
            label: `${q.k} · ${q.name}`,
            content: (
              <ol className={`c3-foda-list q-${q.k}`}>
                {q.items.map((it, j) => (
                  <li key={j}>
                    <CapIcon size={40}>{`${q.k}${j + 1}`}</CapIcon>
                    <div>
                      <b>{it.t}</b>
                      <p>{it.d}</p>
                    </div>
                  </li>
                ))}
              </ol>
            ),
          }))}
        />
        <ReadMore label="Ver la figura FODA original del documento">
          <Figure src="./media/fig-3-0-foda.png" caption="Matriz FODA de Coca-Cola FEMSA" source="Fuente: elaboración propia." maxWidth={720} />
          <p className="muted">La figura del documento resume cuatro oportunidades; el texto desarrolla cinco (incluye el crecimiento del consumo per cápita en mercados emergentes).</p>
        </ReadMore>
      </Section>

      <Section id="c3-efe-efi" num="3.2" title="Matrices EFE y EFI" kicker="Prueba 2 · los relojes de presión">
        <p>{EFE_TEXT.intro}</p>
        <MatrixLab efe={EFE} efi={EFI} />
        <Callout variant="formula" title="Cómo se calcula">
          Puntuación de cada factor = peso × calificación. La suma de los pesos es exactamente 1.00, así que el total va de 1.00 a 4.00 y el promedio de referencia es 2.50 (David y David, 2017).
        </Callout>
        <Sub>1. Matriz EFE: ¿qué tan bien responde KOF a su entorno?</Sub>
        <p>{EFE_TEXT.metodo}</p>
        <Paras list={EFE_TEXT.interp} />
        <Aprovechamiento
          items={[
            { t: 'Oportunidades aprovechadas', pct: 91.1, got: '1.75', max: '1.92', formula: '0.48 × 4', c: 'ok' },
            { t: 'Desempeño frente a amenazas', pct: 64.4, got: '1.34', max: '2.08', formula: '0.52 × 4', c: 'bad' },
          ]}
        />
        <ReadMore label="Ver la Tabla 3.2 y la Figura 3.2 tal como aparecen en el documento">
          <DocTable
            caption="Tabla 3.2. Matriz de Evaluación de Factores Externos (EFE) de Coca-Cola FEMSA"
            source="Fuente: elaboración propia con base en el método de David y David (2017) y la base de hechos de KOF de los Capítulos I y II."
            columns={['Clave', 'Factor externo clave', 'Peso', 'Calif.', 'Puntuación']}
            rows={[...matrixRows(EFE), ['', <b key="t">TOTAL MATRIZ EFE</b>, '1.00', '—', <b key="v">3.09</b>]]}
            numeric={[2, 3, 4]}
            highlight={(r) => typeof r[1] === 'string' && r[1].startsWith('Subtotal')}
            compact
          />
          <Figure src="./media/fig-3-2-efe.png" caption="Figura 3.2. Contribución ponderada por factor en la Matriz EFE de Coca-Cola FEMSA" source="Fuente: elaboración propia con base en los resultados de la Tabla 3.2." maxWidth={720} />
        </ReadMore>
        <Sub>2. Matriz EFI: ¿qué tan sólida está KOF por dentro?</Sub>
        <p>{EFI_TEXT.intro}</p>
        <p>{EFI_TEXT.metodo}</p>
        <Paras list={EFI_TEXT.interp} />
        <Aprovechamiento
          items={[
            { t: 'Fortalezas', pct: 92.0, got: '2.06', max: '2.24', formula: '0.56 × 4', c: 'ok', note: 'Porcentaje: cálculo del equipo (2.06 / 2.24).' },
            { t: 'Debilidades', pct: 36.9, got: '0.65', max: '1.76', formula: '0.44 × 4', c: 'bad', note: 'Porcentaje: cálculo del equipo (0.65 / 1.76).' },
          ]}
        />
        <Callout variant="dato" title="EFE vs. EFI">
          Afuera KOF responde bien (3.09); adentro está bien pero con dos debilidades mayores, D1 (refrescos) y D2 (México y Brasil), que suman 23% del peso total de la matriz. Por eso el Capítulo IV apunta a diversificar el portafolio, estabilizar el ERP y resolver los fletes largos del sureste.
        </Callout>
        <ReadMore label="Ver la Tabla 3.3 y la Figura 3.3 tal como aparecen en el documento">
          <DocTable
            caption="Tabla 3.3. Matriz de Evaluación de Factores Internos (EFI) de Coca-Cola FEMSA"
            source="Fuente: elaboración propia con base en el método de David y David (2017) y la base de hechos de KOF de los Capítulos I y II."
            columns={['Clave', 'Factor interno clave', 'Peso', 'Calif.', 'Puntuación']}
            rows={[...matrixRows(EFI), ['', <b key="t">TOTAL MATRIZ EFI</b>, '1.00', '—', <b key="v">2.71</b>]]}
            numeric={[2, 3, 4]}
            highlight={(r) => typeof r[1] === 'string' && r[1].startsWith('Subtotal')}
            compact
          />
          <Figure src="./media/fig-3-3-efi.png" caption="Figura 3.3. Contribución ponderada por factor en la Matriz EFI de Coca-Cola FEMSA" source="Fuente: elaboración propia con base en los resultados de la Tabla 3.3." maxWidth={720} />
        </ReadMore>
      </Section>

      <Section id="c3-mpc" num="3.3" title="Matriz del Perfil Competitivo (MPC)" kicker="Prueba 3 · cara a cara">
        <Paras list={MPC_TEXT.intro} />
        <p>
          <b>Elige al competidor</b> y compara factor por factor: la barra izquierda es KOF y la derecha el rival (calificación y, entre paréntesis, puntuación ponderada).
        </p>
        <HeadToHead rows={MPC} />
        <Sub>3.3.1 Metodología de evaluación</Sub>
        <Paras list={MPC_TEXT.metodo.filter((_, i) => i !== 2)} />
        <div className="c3-scale">
          {['Debilidad importante', 'Debilidad menor', 'Fortaleza moderada', 'Fortaleza importante'].map((t, i) => (
            <span key={t}>
              <CapIcon size={38}>{i + 1}</CapIcon>
              {t}
            </span>
          ))}
        </div>
        <Sub>3.3.2 Matriz del Perfil Competitivo de Coca-Cola FEMSA</Sub>
        <DocTable
          caption="Tabla 3.4. Matriz del Perfil Competitivo de Coca-Cola FEMSA"
          source={MPC_TEXT.fuente}
          columns={['Factor crítico de éxito', 'Peso', 'KOF', 'Arca Continental', 'GEPP']}
          rows={[...MPC.map((r) => [r.f, f2(r.w), `${r.kof} (${f2(r.w * r.kof)})`, `${r.arca} (${f2(r.w * r.arca)})${r.raw[1] === '06' ? ' *' : ''}`, `${r.gepp} (${f2(r.w * r.gepp)})`]), [<b key="t">TOTAL</b>, '1.00', <b key="k">3.82</b>, <b key="a">3.75</b>, <b key="g">3.38</b>]]}
          numeric={[1, 2, 3, 4]}
          highlight={[MPC.length]}
        />
        <p className="doc-source">
          {MPC_TEXT.nota} * En el documento la celda aparece como «4 (06)»; aquí se muestra 0.56 (0.14 × 4), que es el valor que da el total de 3.75.
        </p>
        <Sub>3.3.3 Justificación de los factores evaluados</Sub>
        <Paras list={MPC_TEXT.just.slice(0, 3)} />
        <ReadMore label="Leer el resto de la justificación">
          <Paras list={MPC_TEXT.just.slice(3)} />
        </ReadMore>
        <Sub>3.3.4 Cálculo e interpretación de resultados</Sub>
        <Callout variant="formula" title="Puntuación total = Σ (Peso × Calificación)">
          <p>MPC de KOF = (0.17 × 4) + (0.17 × 4) + (0.14 × 4) + (0.13 × 4) + (0.10 × 3) + (0.11 × 4) + (0.10 × 4) + (0.08 × 3) = <b>3.82</b></p>
          <p>Aplicando el mismo procedimiento: Arca Continental = <b>3.75</b>; GEPP = <b>3.38</b>.</p>
        </Callout>
        <Paras list={MPC_TEXT.interp} />
      </Section>

      <Section id="c3-pestel" num="3.4" title="Análisis PESTEL" kicker="Prueba 4 · seis etiquetas del entorno">
        <Paras list={PESTEL_TEXT.intro} />
        <p>
          <b>Toma una botella del anaquel</b>: cada etiqueta es una dimensión del entorno. El color del líquido indica su clasificación (oscuro = amenaza alta, caramelo = mixto, verde = oportunidad alta).
        </p>
        <PestelBottles items={PESTEL} extras={PESTEL_EXTRAS} />
        <Sub>3.4.7 Matriz de análisis PESTEL</Sub>
        <DocTable
          caption="Tabla 3.5. Análisis PESTEL de Coca-Cola FEMSA"
          source={PESTEL_TEXT.fuente}
          columns={['Factor', 'Situación identificada', 'Impacto en KOF', 'Clasificación']}
          rows={PESTEL.map((p) => [<b key="n">{p.name}</b>, p.sit, p.imp, p.cls])}
        />
        <p className="doc-source">{PESTEL_TEXT.nota}</p>
        <Sub>Interpretación del análisis PESTEL</Sub>
        <Paras list={PESTEL_TEXT.interp} />
      </Section>

      <Section id="c3-turbulencia" num="3.5" title="Análisis del nivel de turbulencia del entorno" kicker="Prueba 5 · el termómetro">
        <Paras list={TURB_TEXT.intro} />
        <Sub>3.5.1 Metodología de evaluación</Sub>
        <p>{TURB_TEXT.metodo[0]}</p>
        <div className="c3-levels wide">
          {LEVELS.map((l, i) => (
            <Reveal key={l.n} delay={i * 0.06} className={`c3-lv lv${i + 1}`}>
              <b>{i + 1}</b>
              <span>{l.n}</span>
              <small>{l.d}</small>
            </Reveal>
          ))}
        </div>
        <Paras list={TURB_TEXT.metodo.slice(4)} />
        <Sub>3.5.2 Evaluación del nivel de turbulencia de Coca-Cola FEMSA</Sub>
        <Turbulencia dims={TURB_DIM} levels={LEVELS} />
        <DocTable
          caption="Tabla 3.6. Evaluación del nivel de turbulencia de Coca-Cola FEMSA"
          source={TURB_TEXT.fuente}
          columns={['Dimensión', 'Puntuación', 'Justificación']}
          rows={[...TURB_DIM.map((d) => [d.d, d.v, d.j]), [<b key="t">TOTAL</b>, <b key="v">18</b>, 'Promedio: 3.60']]}
          numeric={[1]}
          highlight={[TURB_DIM.length]}
        />
        <Sub>3.5.3 Cálculo del nivel de turbulencia</Sub>
        <Callout variant="formula" title="Nivel de turbulencia = suma de puntuaciones / número de dimensiones">
          <p>(4 + 4 + 4 + 3 + 3) / 5 = 18 / 5 = <b>3.60</b></p>
        </Callout>
        <Paras list={TURB_TEXT.calc.slice(5)} />
        <Sub>3.5.4 Interpretación de resultados</Sub>
        <Paras list={TURB_TEXT.interp} />
        <Sub>3.5.5 Implicaciones estratégicas</Sub>
        <p>{TURB_TEXT.impl[0]}</p>
        <div className="c3-impl wide">
          {TURB_TEXT.impl.slice(1, 5).map((t, i) => (
            <Reveal key={i} delay={i * 0.07} className="label-card">
              <span className="label-tag">{['Escenarios', 'Portafolio', 'Digital', 'Riesgos'][i]}</span>
              <p>{t}</p>
            </Reveal>
          ))}
        </div>
        <p>{TURB_TEXT.impl[5]}</p>
        <Sub>3.5.6 Conclusión del nivel de turbulencia</Sub>
        <Paras list={TURB_TEXT.concl} />
      </Section>

      <Section id="c3-cadena" num="3.6" title="Cadena de valor" kicker="Prueba 6 · la banda transportadora">
        <p>{CADENA_TEXT.intro}</p>
        <p>
          <b>Toca cada estación de la línea</b> (o una actividad de apoyo) para ver cómo opera KOF y qué aporta al margen. Las marcadas en amarillo son los tres puntos de presión del análisis.
        </p>
        <Conveyor rows={CADENA} pressure={['Logística de entrada', 'Logística de salida', 'Desarrollo tecnológico']} />
        <StatGrid
          items={[
            { value: 55, label: 'plantas embotelladoras', note: '27 en México, 11 en Brasil' },
            { value: 256, label: 'centros de distribución', note: '137 en México' },
            { value: 4150.4, decimals: 1, suffix: ' M', label: 'cajas unidad en 2025' },
            { value: 45.6, decimals: 1, suffix: '%', label: 'margen bruto' },
          ]}
        />
        <Callout variant="dato" title="Interpretación de la cadena de valor">
          {CADENA_TEXT.interp}
        </Callout>
        <ReadMore label="Ver la Tabla 3.5 de la cadena de valor completa">
          <DocTable caption="Tabla 3.5. Actividades primarias y de apoyo en la cadena de valor de Coca-Cola FEMSA" source={CADENA_TEXT.fuente} columns={['Actividad', 'Tipo', 'Operación actual en KOF', 'Aporte al margen o cuello de botella']} rows={CADENA.map((r) => [<b key="a">{r.a}</b>, r.tipo, r.op, r.aporte])} compact />
        </ReadMore>
      </Section>

      <Section id="c3-capacidades" num="3.7" title="Capacidades estructurales y competencias organizativas" kicker="Prueba 7 · lo que hay en la planta">
        <p>{CAP_TEXT.intro}</p>
        <div className="c3-caps-grid wide">
          {CAPACIDADES.map((c, i) => (
            <Reveal key={c.c} delay={i * 0.07} className="label-card c3-capcard">
              <span className="label-tag">Capacidad {i + 1}</span>
              <h4>{c.c}</h4>
              <p>{c.ev}</p>
              <span className="c3-eval">{c.eval}</span>
            </Reveal>
          ))}
        </div>
        <p className="doc-source">Tabla 3.6. Principales capacidades estructurales de Coca-Cola FEMSA. {CADENA_TEXT.fuente}</p>
        <Sub>Cuatro competencias organizativas</Sub>
        <p>{CAP_TEXT.puente}</p>
        <ol className="c3-comp wide">
          {COMPETENCIAS.map((c, i) => (
            <Reveal as="li" key={c.t} delay={i * 0.07}>
              <span className="c3-comp-n">{String(i + 1).padStart(2, '0')}</span>
              <b>{c.t}</b>
              <p>{c.d}</p>
            </Reveal>
          ))}
        </ol>
        <Reveal className="c3-hybrid wide">
          <div>
            <span className="eyebrow">Antes</span>
            <b>Ventaja física</b>
            <small>plantas y camiones</small>
          </div>
          <span className="c3-hybrid-plus" aria-hidden="true">
            →
          </span>
          <div className="on">
            <span className="eyebrow">Ahora</span>
            <b>Ventaja híbrida</b>
            <small>escala física + analítica comercial</small>
          </div>
        </Reveal>
        <Callout variant="dato" title="Interpretación de capacidades y competencias">
          {CAP_TEXT.interp}
        </Callout>
      </Section>

      <Section id="c3-directivas" num="3.8" title="Competencias directivas" kicker="Prueba 8 · quién opera la planta">
        <p>{DIR_TEXT.intro}</p>
        <StatGrid
          items={[
            { value: 12, label: 'personas en el equipo directivo' },
            { value: 8, label: 'de 12 asumieron su puesto en 2023 o después' },
            { value: 11, label: 'reportes directos al director general' },
            { value: 3, label: 'COO regionales', note: 'México, Brasil y Latinoamérica' },
          ]}
        />
        <SpanOfControl />
        <Tabs
          className="c3-dir-tabs"
          items={DIRECTIVAS.map((d) => ({
            id: d.c,
            label: d.c,
            content: (
              <div className="c3-dir">
                <div>
                  <span className="eyebrow">Cómo se observa en KOF</span>
                  <p>{d.obs}</p>
                </div>
                <div className="c3-dir-reto">
                  <span className="eyebrow">Reto directivo actual</span>
                  <p>{d.reto}</p>
                </div>
              </div>
            ),
          }))}
        />
        <ReadMore label="Ver la Tabla 3.7 completa">
          <DocTable caption="Tabla 3.7. Competencias directivas relevantes en la alta dirección de KOF" source={DIR_TEXT.fuente} columns={['Competencia directiva', 'Cómo se observa en KOF', 'Reto directivo actual']} rows={DIRECTIVAS.map((d) => [<b key="c">{d.c}</b>, d.obs, d.reto])} compact />
        </ReadMore>
        <Callout variant="dato" title="Interpretación de competencias directivas">
          {DIR_TEXT.interp}
        </Callout>
      </Section>

      <Section id="c3-riesgos" num="3.9" title="Identificación de los riesgos de la organización" kicker="Prueba 9 · el mapa de calor">
        <p>{RIESGOS_TEXT.intro}</p>
        <p>
          <b>Toca un riesgo</b> en el mapa o en las barras para ver su evidencia y la mitigación propuesta.
        </p>
        <RiskLab risks={RIESGOS} />
        <p className="doc-source">Escala y evaluación del equipo: nivel = probabilidad (1 a 5) × impacto (1 a 5).</p>
        <Callout variant="alerta" title="Interpretación del mapa de riesgos">
          {RIESGOS_TEXT.interp}
        </Callout>
        <BubbleList items={['Crítico: R1 (25 puntos).', 'Alto: R2 (20), R3 (16) y R4 (16).', 'Medio: R5 (10) y R6 (9).']} />
        <ReadMore label="Ver la Tabla 3.8 y la Figura 3.1 tal como aparecen en el documento">
          <DocTable
            caption="Tabla 3.8. Matriz de identificación y evaluación de riesgos de Coca-Cola FEMSA"
            source={RIESGOS_TEXT.fuente}
            columns={['ID y Riesgo', 'Categoría', 'Evidencia en KOF', 'P × I = Nivel', 'Mitigación sugerida']}
            rows={RIESGOS.map((r) => [<b key="r">{`${r.id}. ${r.name}`}</b>, r.cat, r.ev, `${r.p} × ${r.i} = ${r.n} (${r.nivel})`, r.mit])}
            compact
          />
          <Figure src="./media/fig-3-1-riesgos.png" caption="Figura 3.1. Nivel de exposición de los riesgos principales identificados en Coca-Cola FEMSA" source="Fuente: elaboración propia con base en la evaluación de la Tabla 3.8." maxWidth={640} />
        </ReadMore>
      </Section>
    </Chapter>
  )
}
