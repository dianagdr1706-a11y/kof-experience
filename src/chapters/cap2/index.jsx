import Chapter from '../../core/Chapter.jsx'
import { Section, Sub, Reveal, Figure, DocTable, Callout, ReadMore, StatGrid, FlipCard, BubbleList } from '../../core/ui.jsx'
import { LineaEmbotellado, Directores } from './Linea.jsx'
import { Accionistas, Tarima, Escala, IngresosChart, Caducidad, Segmentos, PesoPaises } from './Empresa.jsx'
import MapaKOF from './Mapa.jsx'
import { Anaquel, Mezcla, Principios, Prioridades, Medidores } from './Marca.jsx'
import Organigrama from './Organigrama.jsx'
import { CicloDavid, EtapasDavid, Razones, RutaDavid } from './David.jsx'
import { HITOS, DIRECTORES, PATRONES, ACCIONISTAS, FICHA, CRITERIOS_TAMANO, CONTRATOS, PRESENCIA, PORTAFOLIO, FILOSOFIA, PRINCIPIOS, PRIORIDADES, SOSTENIBILIDAD, MODELOS, CAP_DAVID } from './data.js'
import './cap2.css'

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
    { id: 'c2-territorios', title: '2.2.4 Territorios de operación' },
    { id: 'c2-portafolio', title: '2.2.5 Marcas, portafolio y logotipo' },
    { id: 'c2-filosofia', title: '2.3 Filosofía' },
    { id: 'c2-organigrama', title: '2.4 Organigrama' },
    { id: 'c2-modelo', title: '2.5 Modelo de administración estratégica' },
  ],
  notes: {
    default: 'Capítulo II, La planta: quién es KOF, de dónde viene, dónde opera, qué vende, quién la dirige y con qué modelo la analizamos (Fred R. David).',
    'cap2-cover': 'Abrir con la idea: cada matriz que viene depende de entender qué tipo de empresa es KOF. Cifras al cierre de 2025, 9M26 y 3T26.',
    'c2-historia': 'Arrastrar la línea de embotellado: de la Cervecería Cuauhtémoc (1890) a 2026. El salto de escala es Panamco 2003 (~US$3,600 M). Cuatro patrones: compras, diversificación, salidas disciplinadas y dependencia de TCCC/FEMSA.',
    'c2-descripcion': 'S.A.B. de C.V. controlada: FEMSA 47.2% y TCCC 27.8% del capital, 88.9% de los votos juntos. Gran empresa: 90,200 empleados, 360 veces el tope de la mediana. Ingresos de Ps. 291,746 M; margen EBITDA cerca de 20%.',
    'c2-territorios': 'Tocar países en el mapa. 9 consolidados + Venezuela. 55 plantas, 256 CD. México 48.5% del volumen y Brasil 28.4%; juntos 74.9% de los ingresos. Sudamérica gana peso en la utilidad (cálculo del equipo).',
    'c2-portafolio': 'Abrir el refrigerador: 4 categorías. Refrescos 74.7% del volumen y Coca-Cola 60.3%: por eso el IEPS 2026 pega en el corazón del negocio. Logotipo: Spencerian de TCCC + FEMSA.',
    'c2-filosofia': 'Propósito, misión y visión (2023: plataforma comercial). Diez principios en tres preguntas, seis prioridades. Sostenibilidad: alcance 3 ya cumplido, alcances 1 y 2 a 56% del camino. Tensión propósito vs portafolio.',
    'c2-organigrama': 'Organigrama reconstruido por el equipo. Consejo de 16 (50% independientes), CEO Ian Craig con 11 reportes. Estructura funcional + geográfica: COO México, Brasil y Latinoamérica. Líneas punteadas = inferencias.',
    'c2-modelo': 'Modelo de David: formulación, implementación y evaluación. Etapas de insumos (EFE, EFI, MPC), ajuste (FODA, PEYEA, BCG) y decisión (MPEC). Cinco razones de la elección y cómo cada capítulo sigue el modelo.',
  },
}

export default function Cap2() {
  return (
    <Chapter meta={meta}>
      <p className="lead c2-intro">
        Este capítulo presenta a Coca-Cola FEMSA, S.A.B. de C.V. (KOF) tal como es hoy y cómo llegó a serlo, porque cada matriz de los capítulos siguientes depende de entender qué tipo de empresa es, dónde opera, qué vende, quién la controla y quién la dirige.
      </p>
      <p className="c2-intro">
        Primero se recorre su historia y se interpreta el patrón estratégico que muestra; después se describe la empresa (sociedad, tamaño, giro, territorios, marcas y logotipo), su filosofía institucional, su organigrama y, por último, el modelo de administración estratégica que usamos como marco teórico, con la justificación de por qué elegimos a Fred R. David. Las cifras son las más recientes disponibles: cierre de 2025, acumulado de nueve meses de 2026 (9M26) y el reporte del tercer trimestre de 2026 (3T26), publicado el 26 de octubre de 2026.
      </p>

      {/* ------------------------------------------------------------ 2.1 */}
      <Section id="c2-historia" num="2.1" title="Historia – origen de la empresa" kicker="La línea de embotellado">
        <p className="lead">
          KOF no nació como empresa de refrescos. Su origen está en Monterrey, Nuevo León, donde en 1890 cinco empresarios fundaron la Cervecería Cuauhtémoc con 70 operarios y 2 empleados administrativos (FEMSA, s. f.).
        </p>
        <div className="stat-grid c2-years">
          {[
            { v: '1890', l: 'Cervecería Cuauhtémoc, Monterrey', n: '5 empresarios · 70 operarios · 2 administrativos' },
            { v: '1979', l: 'primera franquicia de Coca-Cola', n: 'Ciudad de México y zonas aledañas' },
            { v: '2003', l: 'compra de Panamco', n: 'cerca de US$3,600 M incluyendo deuda' },
            { v: '2.3×', l: 'volumen 2025 vs. 2003', n: '4,150.4 M frente a unos 1,824 M de cajas unidad (lectura del equipo)' },
          ].map((x, k) => (
            <Reveal key={x.v} delay={k * 0.08} className="stat">
              <div className="big-number">{x.v}</div>
              <div className="stat-label">{x.l}</div>
              <div className="stat-note">{x.n}</div>
            </Reveal>
          ))}
        </div>
        <p>
          En 1936 se formó Valores Industriales, S.A. (VISA), un holding que reunió las empresas del grupo, y en 1979 su División de Refrescos adquirió la primera franquicia de Coca-Cola, mediante la compra de embotelladoras en la Ciudad de México y zonas aledañas (FEMSA, s. f.; Coca-Cola FEMSA, 2026a). En 1988 VISA constituyó a FEMSA como su principal subsidiaria y, en 1998, cambió su nombre a FEMSA (FEMSA, s. f.).
        </p>
        <p>
          La sociedad que hoy conocemos como KOF se organizó el <b>30 de octubre de 1991</b> con una duración de 99 años, cuando FEMSA transfirió sus embotelladoras a FEMSA Refrescos, S.A. de C.V. En junio de 1993 una subsidiaria de The Coca-Cola Company (TCCC) suscribió 30.0% del capital y en septiembre FEMSA colocó entre el público acciones Serie L equivalentes a 19.0%, listadas en la Bolsa Mexicana de Valores (BMV) y, como ADS, en la NYSE (Coca-Cola FEMSA, 2026a). Esto significa que desde su primer año como empresa pública KOF tuvo dos socios estratégicos con funciones distintas: la dueña de la marca (TCCC) y el grupo controlante (FEMSA). El 5 de diciembre de 2006, por reformas a la Ley del Mercado de Valores, se convirtió en sociedad anónima bursátil (S.A.B. de C.V.) (Coca-Cola FEMSA, 2026a).
        </p>
        <Sub>La línea de tiempo, de 1890 a 2026</Sub>
        <p>
          La Tabla 2.1 reúne los hitos que consideramos más relevantes. <b>Arrastra la banda</b> (o usa el deslizador y las flechas): cada botella que pasa bajo la llenadora es un hito; la botella de contorno marca la compra de Panamco.
        </p>
        <LineaEmbotellado />
        <div className="doc-source">Fuente: elaboración propia con base en Coca-Cola FEMSA (2026a, 2026e, 2026c, s. f.-a), FEMSA (2022, s. f.) y Coca-Cola FEMSA (2003).</div>
        <ReadMore label="Ver la Tabla 2.1 y la Figura 2.1 originales">
          <DocTable caption="Tabla 2.1. Línea de tiempo de Coca-Cola FEMSA" columns={['Año', 'Hito', 'Relevancia estratégica']} rows={HITOS.map((h) => [h.y, h.hito, h.rel])} compact />
          <Figure src="./media/fig-2-1-linea-tiempo.png" caption="Figura 2.1. Línea de tiempo de Coca-Cola FEMSA, 1890 a 2026" source="Fuente: elaboración propia con base en la Tabla 2.1." />
        </ReadMore>
        <Callout title="El hito que cambió la escala">
          Panamerican Beverages se había constituido en 1945 en Panamá y su grupo ya operaba franquicias de Coca-Cola en México desde 1941, además de Brasil, Colombia, Venezuela y Centroamérica (company-histories.com, s. f., fuente secundaria). Con la operación del 6 de mayo de 2003, por cerca de US$3,600 M incluyendo deuda y con un costo contable de Ps. 42,807 M, KOF llegó a Guatemala, Nicaragua, Costa Rica, Panamá, Colombia, Venezuela y Brasil, además de territorios adicionales en México (Coca-Cola FEMSA, 2003, 2006). Según la gráfica de la presentación a inversionistas, el volumen era de unos 1,824 millones de cajas unidad al integrar Panamco en 2003; en 2025 fue de 4,150.4 millones, es decir, 2.3 veces más (Coca-Cola FEMSA, 2026b, 2026a; la cifra de 2003 es una lectura del equipo de esa gráfica).
        </Callout>
        <Sub>Cuatro directores generales</Sub>
        <p>
          Han sido cuatro directores generales en más de tres décadas (Tabla 2.2): los tres primeros duraron 7, 14 y 8 años, y los dos más recientes, Santa María e Ian Craig, hicieron carrera dentro de KOF (Coca-Cola FEMSA, s. f.-a; FEMSA, 2022).
        </p>
        <Directores />
        <DocTable caption="Tabla 2.2. Directores generales de KOF" columns={['Periodo', 'Director general', 'Perfil']} rows={DIRECTORES.map((d) => [d.per, d.n, d.perfil])} source="Fuente: elaboración propia con base en Coca-Cola FEMSA (s. f.-a) y FEMSA (2022)." compact />
        <Sub>Patrón estratégico que muestra la historia</Sub>
        <p>Leyendo la tabla en conjunto identificamos cuatro patrones. Toca cada tarjeta para leer la evidencia.</p>
        <div className="grid-2 c2-patrones">
          {PATRONES.map((p, k) => (
            <FlipCard
              key={p.t}
              height={300}
              front={
                <>
                  <span className="c2-patron-n">0{k + 1}</span>
                  <h3>{p.t}</h3>
                  <small>Toca para ver la evidencia</small>
                </>
              }
              back={<p>{p.d}</p>}
            />
          ))}
        </div>
        <p>
          Desde 2020 el patrón cambia de enfoque: ya no destacan las compras de territorios sino la digitalización (Juntos+), el financiamiento sostenible y la infraestructura. La razón la vemos en las cifras: en 2025 el volumen cayó 1.8% pero los ingresos subieron 4.3%, lo que obliga a crecer por precio, mezcla y eficiencia más que por simple expansión territorial (Coca-Cola FEMSA, 2026a).
        </p>
      </Section>

      {/* ------------------------------------------------------------ 2.2 */}
      <Section id="c2-descripcion" num="2.2" title="Descripción de la empresa" kicker="La ficha técnica">
        <Sub id="c2-sociedad">2.2.1 Tipo de sociedad y propiedad</Sub>
        <p>
          KOF es una <b>sociedad anónima bursátil de capital variable (S.A.B. de C.V.)</b>, constituida el 30 de octubre de 1991, con domicilio en la calle Mario Pani 100, colonia Santa Fe Cuajimalpa, Alcaldía Cuajimalpa de Morelos, Ciudad de México (Coca-Cola FEMSA, 2026a). Cotiza en la BMV con la clave KOFUBL (cada unidad equivale a 3 acciones serie B y 5 serie L) y sus ADS cotizan en la NYSE con la clave KOF (un ADS equivale a 10 unidades) (Coca-Cola FEMSA, 2026a).
        </p>
        <p>
          Esta estructura accionarial de cuatro series es resultado de la reorganización corporativa ejecutada el 11 de abril de 2019, fecha en la que KOF completó una división de acciones de ocho por una, emitió nuevas acciones Serie B con derecho a voto pleno y creó las unidades vinculadas KOFUBL en reemplazo de las antiguas acciones Serie L (Coca-Cola FEMSA, s. f.-l). Con ello, la empresa buscó ampliar su liquidez bursátil sin alterar el equilibrio de control entre FEMSA y TCCC.
        </p>
        <div className="doc-caption">Tabla 2.3. Estructura accionaria de KOF (pasa el cursor por cada serie)</div>
        <Accionistas />
        <DocTable
          columns={['Accionista', 'Serie', '% del capital', '% con voto pleno']}
          rows={ACCIONISTAS.map((a) => [a.n, a.serie, `${a.cap.toFixed(1)}%`, a.voto == null ? 'no aplica' : `${a.voto.toFixed(1)}%`])}
          numeric={[2, 3]}
          source="Fuente: elaboración propia con base en Coca-Cola FEMSA (2026a), Item 7. Total: 16,806,658,096 acciones."
          compact
        />
        <p>
          La lectura de la Tabla 2.3 es directa: FEMSA y TCCC suman <b>75.0% del capital y 88.9% de los votos</b> (suma del equipo), y operan bajo un convenio de accionistas enmendado en 2010 (Coca-Cola FEMSA, 2026a). Alrededor de 76.06% del voto de FEMSA está en el Fideicomiso Irrevocable No. 463, que agrupa a varias familias empresarias (Coca-Cola FEMSA, 2026a). Además, los contratos de embotellador pueden rescindirse si cambia el control de KOF sin consentimiento de TCCC (Coca-Cola FEMSA, 2026a).
        </p>
        <Callout variant="nota" title="Una empresa controlada">
          El público inversionista (25.0% de las acciones) comparte el resultado, pero no decide el rumbo. Para la administración estratégica esto implica que toda estrategia de crecimiento debe ser aceptable para dos controlantes con intereses que interpretamos como distintos: FEMSA, que busca rentabilidad de su portafolio, y TCCC, que busca crecimiento de la marca.
        </Callout>
        <p>
          La relación con FEMSA también es comercial. En 2025 KOF vendió a empresas de FEMSA, principalmente OXXO, Ps. 10,467 M (Coca-Cola FEMSA, 2026a), alrededor de 3.6% de sus ingresos (cálculo del equipo: 10,467 / 291,746). Es un cliente relevante, pero no dominante.
        </p>

        <Sub id="c2-tamano">2.2.2 Tamaño de la empresa</Sub>
        <p>
          Para clasificar el tamaño usamos cuatro criterios explícitos (Tabla 2.5). El primero es el oficial mexicano: el Acuerdo de estratificación de 2009 solo define micro, pequeña y mediana empresa, y el tope de la mediana industria es de 250 trabajadores (DOF, 2009). Los otros tres criterios son comparaciones propias: personal, posición en el Sistema Coca-Cola y escala frente a otro embotellador.
        </p>
        <StatGrid
          items={[
            { value: 90200, prefix: '+', label: 'empleados', note: '65.8% sindicalizados · 212 contratos colectivos · 111 sindicatos' },
            { value: 55, label: 'plantas', note: 'y 256 centros de distribución (137 en México)' },
            { value: 268, suffix: ' M', label: 'consumidores al día', note: 'cerca de 2.1 millones de puntos de venta' },
            { value: 291746, prefix: 'Ps. ', suffix: ' M', label: 'ingresos 2025 (+4.3%)', note: 'EBITDA ajustado Ps. 59,110 M · margen 20.3%' },
          ]}
        />
        <DocTable caption="Tabla 2.4. Ficha de tamaño de KOF" columns={['Concepto', 'Dato']} rows={FICHA} source="Fuente: Coca-Cola FEMSA (2026a, 2026b, 2026c, 2026g)." compact />
        <div className="grid-2 c2-size">
          <Reveal className="card">
            <span className="eyebrow">Criterio oficial (DOF, 2009)</span>
            <Tarima />
          </Reveal>
          <Reveal className="card" delay={0.1}>
            <span className="eyebrow">Frente a otro embotellador</span>
            <Escala />
            <span className="eyebrow">En el Sistema Coca-Cola</span>
            <p className="c2-size-sys">
              <b>≈12.3%</b> del volumen total del Sistema en 2025: el mayor embotellador franquiciatario del mundo.
            </p>
          </Reveal>
        </div>
        <DocTable
          caption="Tabla 2.5. Criterios para clasificar el tamaño de KOF"
          columns={['Criterio', 'Referencia', 'Dato de KOF', 'Resultado']}
          rows={CRITERIOS_TAMANO}
          source="Fuente: elaboración propia con base en DOF (2009), Coca-Cola FEMSA (2026a, 2026b) y Arca Continental (2026). La clasificación como gran empresa es inferencia del equipo."
          compact
        />
        <p>
          Con estos criterios clasificamos a KOF como <b>gran empresa multinacional</b>: ninguna norma oficial define «gran empresa», pero KOF supera el tope de la mediana por un factor de 360 en personal y es el líder de su categoría en el Sistema Coca-Cola.
        </p>
        <Callout variant="alerta" title="Discrepancia entre fuentes">
          El comunicado del Informe Integrado 2025 habla de más de 93,000 empleados y 56 plantas, mientras que el 20-F, el reporte del 3T26 y el comunicado de mayo de 2026 hablan de más de 90,200 empleados y 55 plantas (Coca-Cola FEMSA, 2026a, 2026c, 2026d, 2026e). Usamos la segunda serie por ser más reciente y estar en el reporte presentado a la SEC.
        </Callout>
        <p>
          La Figura 2.2 resume el tamaño en ingresos. De 2021 a 2025 los ingresos crecieron 49.8% nominal, a una tasa anual compuesta de 10.6%, y el EBITDA ajustado a 11.1% anual (cálculo del equipo con los reportes de Coca-Cola FEMSA, 2023, 2026g); el margen EBITDA pasó de 19.9% a 20.3%. En 9M26 el margen fue de 19.9% frente a 19.1% un año antes (Coca-Cola FEMSA, 2026c). Es decir, el margen se sostuvo cerca de 20% mientras la empresa crecía, aunque no a un ritmo parejo: los ingresos subieron 8.1% en 2023, 14.2% en 2024 y 4.3% en 2025.
        </p>
        <IngresosChart />
        <ReadMore label="Ver la Figura 2.2 original">
          <Figure src="./media/fig-2-2-ingresos-2021-2025.png" caption="Figura 2.2. Ingresos y margen EBITDA ajustado de KOF, 2021 a 9M26" source="Fuente: elaboración propia con base en Coca-Cola FEMSA (2023, 2024, 2025, 2026c, 2026g)." />
        </ReadMore>

        <Sub id="c2-giro">2.2.3 Giro y modelo de negocio</Sub>
        <p>
          El giro de KOF es la producción, mercadotecnia, venta y distribución de bebidas no alcohólicas de marcas de TCCC, y es el mayor embotellador franquiciatario de Coca-Cola del mundo por volumen (Coca-Cola FEMSA, 2026a). Su modelo se basa en contratos de embotellador por territorio. Hay contratos separados con términos sustancialmente iguales para cada territorio, que se prorrogan automáticamente por periodos de 10 años; solo la no renovación requiere aviso (Tabla 2.6).
        </p>
        <div className="doc-caption">Tabla 2.6. Contratos de embotellador por territorio: la «fecha de caducidad» de cada uno</div>
        <Caducidad rows={CONTRATOS} />
        <ReadMore label="Ver la Tabla 2.6 completa">
          <DocTable columns={['Territorio', 'Contratos', 'Vencimiento actual']} rows={CONTRATOS} compact />
        </ReadMore>
        <div className="doc-source">Fuente: Coca-Cola FEMSA (2026a). Los contratos de Nicaragua y Venezuela vencieron en 2026; su estatus actual no se verificó, pero la regla general es la prórroga automática por 10 años.</div>
        <div className="c2-deal wide">
          <Reveal className="c2-deal-side tccc">
            <b>TCCC pone</b>
            <span>el concentrado, las marcas y la inversión en ellas</span>
          </Reveal>
          <div className="c2-deal-mid" aria-hidden="true">
            ⇄
          </div>
          <Reveal className="c2-deal-side kof" delay={0.1}>
            <b>KOF pone</b>
            <span>plantas, refrigeradores, camiones y distribución</span>
          </Reveal>
        </div>
        <p>
          La relación con TCCC define la forma de ganar dinero. KOF compra todo el concentrado a TCCC, solo puede usar insumos y envases aprobados por ella y no puede embotellar bebidas competidoras sin su consentimiento (Coca-Cola FEMSA, 2026a). A cambio, TCCC invierte en las marcas; KOF invierte en plantas, refrigeradores, camiones y distribución. En 2007 y 2008 KOF vendió casi todas sus marcas propias a TCCC y hoy las usa bajo licencia (Coca-Cola FEMSA, 2026a). El resultado es un negocio de capital intensivo (capex de Ps. 26,765 M en 2025) con márgenes de embotellador: margen bruto de 45.6% y de operación de 14.7% en 2025 (Coca-Cola FEMSA, 2026a).
        </p>
        <Sub>Cómo gana dinero: volumen × precio × mezcla</Sub>
        <div className="grid-3 c2-vpm">
          {[
            { t: 'Volumen', d: 'Se mide en cajas unidad (1 caja unidad = 192 onzas de producto terminado).', a: '2025: −1.8%', b: '9M26: +3.4%' },
            { t: 'Precio', d: 'Ingreso promedio por caja unidad.', a: '2025: cerca de 6% mayor (cálculo del equipo)', b: '9M26: +2.5%' },
            { t: 'Mezcla', d: 'Qué categorías, presentaciones y canales se venden.', a: 'México y Centroamérica 9M26: precio por caja +0.2%', b: 'por el cambio hacia presentaciones grandes' },
          ].map((x, k) => (
            <Reveal key={x.t} className="label-card" delay={k * 0.08}>
              <span className="label-tag">{x.t}</span>
              <p>{x.d}</p>
              <span className="pill red">{x.a}</span> <span className="pill">{x.b}</span>
            </Reveal>
          ))}
        </div>
        <ReadMore label="Leer el texto completo del documento">
          <p>
            Los ingresos de KOF se explican con tres variables: volumen, precio y mezcla. El volumen se mide en cajas unidad (una caja unidad equivale a 192 onzas de producto terminado); el precio, como ingreso promedio por caja unidad; y la mezcla, por qué categorías, presentaciones y canales se venden. En 2025 el volumen cayó 1.8% y los ingresos subieron 4.3%, lo que equivale a un ingreso por caja unidad cerca de 6% mayor (cálculo del equipo: ingresos entre cajas unidad). En 9M26 la combinación fue otra: volumen +3.4%, precio promedio por caja +2.5% e ingresos +6.2% (Coca-Cola FEMSA, 2026a, 2026c).
          </p>
          <p>
            La mezcla importa porque limita el precio: en México y Centroamérica el precio por caja casi no cambió en 9M26 (+0.2%) por el cambio de los consumidores hacia presentaciones grandes, que dejan menos ingreso por caja (Coca-Cola FEMSA, 2026c). Por eso la matriz EFI del Capítulo III tendrá que evaluar tanto la capacidad de vender más como la de vender mejor.
          </p>
        </ReadMore>
      </Section>

      {/* ------------------------------------------------------------ 2.2.4 */}
      <Section id="c2-territorios" num="2.2.4" title="Territorios de operación" kicker="La ruta de reparto">
        <p className="lead">
          KOF tiene operación consolidada en <b>nueve países</b>, en dos segmentos de reporte: México y Centroamérica (México, Guatemala, Nicaragua, Costa Rica y Panamá) y Sudamérica (Brasil, Colombia, Argentina y Uruguay), además de su inversión no consolidada en <b>Venezuela</b> (Coca-Cola FEMSA, 2026a, s. f.-d).
        </p>
        <p>
          La cobertura es nacional en Costa Rica, Nicaragua, Panamá y Uruguay y parcial en México (centro, sureste y noreste), Colombia, Brasil y Argentina (Coca-Cola FEMSA, 2026a). <b>Toca un país</b> en el mapa o en la lista para ver sus datos; cambia el color del mapa según volumen, ingresos o plantas.
        </p>
        <MapaKOF />
        <DocTable
          caption="Tabla 2.7. Presencia por país al 31 de diciembre de 2025"
          columns={['País o región', 'Plantas', 'Centros de distribución', 'Puntos de venta (miles)', 'Volumen 2025 (M UC)', '% del volumen']}
          rows={PRESENCIA}
          numeric={[1, 2, 3, 4, 5]}
          highlight={[PRESENCIA.length - 1]}
          source="Fuente: elaboración propia con base en Coca-Cola FEMSA (2026a, s. f.-d). Guatemala aporta 197.8 M UC y Nicaragua, Costa Rica y Panamá 180.3 M UC. Venezuela (no consolidada) tiene 3 plantas, 16 centros de distribución y 147,670 puntos de venta."
          compact
        />
        <p>
          Verificamos la coherencia entre fuentes: las plantas suman 55 (27 + 7 + 7 + 11 + 2 + 1), los centros de distribución 256 y la población atendida 268.3 millones, igual que en el 20-F (Coca-Cola FEMSA, 2026a, s. f.-d). La Figura 2.3 compara cuánto pesa cada país en volumen y en ingresos. México y Brasil generan juntos <b>74.9% de los ingresos</b> (Coca-Cola FEMSA, 2026a).
        </p>
        <PesoPaises />
        <p>
          Guatemala y Centroamérica Sur pesan más en ingresos que en volumen (5.8% y 5.7% de ingresos contra 4.8% y 4.3% de volumen), lo cual indica un precio por caja superior al promedio; Argentina muestra lo contrario (3.8% contra 4.3%), que atribuimos a la inflación y al tipo de cambio, los cuales distorsionan la conversión de sus ingresos a pesos mexicanos (Coca-Cola FEMSA, 2026c).
        </p>
        <ReadMore label="Ver las Figuras 2.3 y 2.4 originales">
          <Figure src="./media/fig-2-3-participacion-paises.png" caption="Figura 2.3. Peso de cada país en el volumen y en los ingresos de KOF, 2025" source="Fuente: elaboración propia con base en Coca-Cola FEMSA (2026a). Nicaragua, Costa Rica y Panamá se reportan en conjunto." />
          <Figure src="./media/fig-2-4-mapa-territorios.png" caption="Figura 2.4. Territorios de operación de Coca-Cola FEMSA" source="Fuente: Coca-Cola FEMSA (s. f.-d)." />
        </ReadMore>
        <Sub>Dos datos más que afectan la estrategia</Sub>
        <div className="grid-2">
          <Reveal className="card">
            <span className="eyebrow">1 · La rentabilidad se mueve al sur</span>
            <Segmentos />
          </Reveal>
          <Reveal className="card c2-vxp" delay={0.1}>
            <span className="eyebrow">2 · La red de producción no es uniforme</span>
            <div className="c2-vxp-row">
              <div>
                <b>107</b>
                <span>M UC por planta en Brasil</span>
              </div>
              <div>
                <b>75</b>
                <span>M UC por planta en México</span>
              </div>
            </div>
            <p className="doc-source">Cálculo del equipo con la Tabla 2.7. Sugiere una red de producción más concentrada en Brasil.</p>
          </Reveal>
        </div>
        <p>
          En 2025 México y Centroamérica generaron 58.1% de los ingresos y 60.3% de la utilidad de operación; en 9M26 fueron 57.5% y 55.1%, mientras Sudamérica subió de 39.7% a 44.9% de la utilidad de operación (cálculo del equipo con Coca-Cola FEMSA, 2026a, 2026c). Un ejemplo operativo de la red es el sureste de México, que se abastece desde la planta de Toluca; en la llamada de resultados del 3T26 el director de finanzas, Gerardo Cruz Celaya, indicó que se desarrollará a largo plazo una nueva planta en esa región para reducir fletes, aunque sin ubicación, monto ni fecha (Xataka México, 2026). Lo tratamos como proyecto, no como obra en marcha.
        </p>
      </Section>

      {/* ------------------------------------------------------------ 2.2.5 */}
      <Section id="c2-portafolio" num="2.2.5" title="Marcas, portafolio y logotipo" kicker="El refrigerador">
        <p className="lead">
          La marca más importante es Coca-Cola, que con sus versiones sin y con bajo azúcar representó <b>60.3% del volumen de 2025</b> (60.7% en 2024 y 60.2% en 2023).
        </p>
        <p>
          La mezcla de volumen de 2025 fue de 74.7% refrescos, 17.0% aguas (incluye garrafón) y 8.3% bebidas no carbonatadas; 70.5% del volumen de refrescos se vendió en presentaciones multiserve y 26.8% en envase retornable (Coca-Cola FEMSA, 2026a). Los formatos van de 192 mililitros hasta el garrafón de 20 litros.
        </p>
        <Mezcla />
        <Sub>Portafolio principal de marcas distribuidas en 2025</Sub>
        <p>Abre el refrigerador: elige una categoría de la Tabla 2.8 y toca cada envase.</p>
        <Anaquel />
        <ReadMore label="Ver la Tabla 2.8 y la Figura 2.5 originales">
          <DocTable caption="Tabla 2.8. Portafolio principal de marcas distribuidas en 2025" columns={['Categoría', 'Marcas']} rows={PORTAFOLIO.map((p) => [p.cat, p.marcas.map((m) => m[0]).join(', ')])} source="Fuente: Coca-Cola FEMSA (2026a), Item 4." compact />
          <Figure src="./media/fig-2-5-portafolio.jpg" caption="Figura 2.5. Portafolio de marcas de Coca-Cola FEMSA" source="Fuente: Coca-Cola FEMSA (s. f.-g)." />
        </ReadMore>
        <p>
          El portafolio también incluye té, bebidas deportivas y energéticas, jugos, café, leche, lácteos de valor agregado y bebidas vegetales, y bebidas listas para tomar con alcohol (Bacardí-Coca-Cola y Topo Chico hard seltzer). Monster se distribuye en todos los países; además KOF distribuye cervezas de Heineken en ciertos mercados, Estrella Galicia y Therezópolis en Brasil y las de ABI en Costa Rica, con ingresos por cerveza de Ps. 5,328.0 M en Sudamérica en 2025 (Coca-Cola FEMSA, 2026a), equivalentes a cerca de 1.8% de los ingresos consolidados (cálculo del equipo).
        </p>
        <Callout variant="alerta" title="Por qué importa el IEPS">
          El portafolio sigue concentrado: tres de cada cinco cajas son Coca-Cola, y los refrescos son tres de cada cuatro. Por eso las medidas fiscales sobre bebidas azucaradas, como el IEPS de 2026 (que subió de Ps. 1.6451 a Ps. 3.0818 por litro para bebidas con azúcar y creó uno de Ps. 1.50 por litro para bebidas con edulcorantes no calóricos), afectan de forma directa el corazón del negocio (Coca-Cola FEMSA, 2026a).
        </Callout>

        <Sub id="c2-logotipo">2.2.6 Logotipo</Sub>
        <div className="c2-logo wide">
          <Figure src="./media/logo-coca-cola-femsa.png" caption="Figura 2.6. Logotipo de Coca-Cola FEMSA" source="Fuente: Coca-Cola FEMSA (s. f.-g)." maxWidth={360} />
          <div className="c2-logo-parts">
            <Reveal className="c2-logo-part">
              <span className="c2-logo-sw script">Coca-Cola</span>
              <p>
                <b>Rectángulo superior:</b> «Coca-Cola» en blanco con letra manuscrita de estilo Spencerian. Proviene del trazo que Frank M. Robinson, socio y contador de John S. Pemberton, dibujó en 1886 al proponer el nombre de la marca (The Coca-Cola Company, s. f.-a). KOF hereda esa identidad porque opera bajo licencia de TCCC.
              </p>
            </Reveal>
            <Reveal className="c2-logo-part" delay={0.1}>
              <span className="c2-logo-sw serif">FEMSA</span>
              <p>
                <b>Rectángulo inferior:</b> «FEMSA» en mayúsculas blancas con tipografía serif de trazo grueso. La unión de ambos corresponde, por inferencia del equipo, a la doble pertenencia de la empresa: TCCC como franquiciante y accionista, y FEMSA como controlante.
              </p>
            </Reveal>
          </div>
        </div>
        <p>
          En 2026 TCCC renovó su identidad visual (en México se anunció el 13 de agosto de 2026 y se centra en el rojo, la «cinta dinámica» y la tipografía Spencerian), pero esto no modifica el logotipo corporativo de KOF (The Coca-Cola Company, 2026). No pudimos verificar el origen del diseño de la palabra «FEMSA» ni un significado oficial de los colores, así que no los atribuimos.
        </p>
      </Section>

      {/* ------------------------------------------------------------ 2.3 */}
      <Section id="c2-filosofia" num="2.3" title="Filosofía de la organización" kicker="La fórmula secreta">
        <p className="lead">
          La filosofía institucional de KOF se expresa en un propósito, una misión, una visión, diez principios y seis prioridades estratégicas. Los presentamos parafraseados y, después, contrastamos qué tanto se reflejan en hechos y cifras, porque una declaración sin evidencia no sirve para el análisis interno del Capítulo III.
        </p>
        <div className="doc-caption">Tabla 2.9. Propósito, misión y visión de KOF (toca cada tarjeta para ver cómo se verifica en los hechos)</div>
        <div className="grid-3 c2-pmv">
          {FILOSOFIA.map((f) => (
            <FlipCard
              key={f.el}
              height={250}
              front={
                <>
                  <span className="c2-pmv-el">{f.el}</span>
                  <h3>«{f.txt}»</h3>
                </>
              }
              back={
                <>
                  <b>Cómo se verifica en los hechos</b>
                  <p>{f.ev}</p>
                </>
              }
            />
          ))}
        </div>
        <div className="doc-source">Fuente: elaboración propia con base en Coca-Cola FEMSA (s. f.-e, 2026a, 2026c, 2026d).</div>
        <p>
          El cambio de visión en 2023, el mismo año del relevo de director general, muestra el giro estratégico: de ser un embotellador que distribuye bebidas a una plataforma que atiende a los clientes (los tenderos) como socios de negocio.
        </p>
        <Sub>Valores y principios: el «ADN» de KOF</Sub>
        <p>
          KOF no publica una lista de «valores» con ese nombre en las páginas que consultamos; lo equivalente son los Principios, que la empresa llama su «ADN». Es importante aclarar que los valores de TCCC (curiosidad, inclusión, empoderamiento y agilidad) corresponden a la página de TCCC México y no a KOF (The Coca-Cola Company, s. f.-b), por lo que no deben confundirse. El sitio organiza los diez principios en tres preguntas (Coca-Cola FEMSA, s. f.-f):
        </p>
        <div className="doc-caption">Tabla 2.10. Principios de KOF y evidencia observable (elige una pregunta)</div>
        <Principios />
        <ReadMore label="Ver la Tabla 2.10 como tabla">
          <DocTable columns={['Grupo (según KOF)', 'Principios', 'Evidencia en hechos o cifras']} rows={PRINCIPIOS.map((p) => [p.q, p.p.join('; '), p.ev])} compact />
        </ReadMore>
        <div className="doc-source">Fuente: elaboración propia con base en Coca-Cola FEMSA (s. f.-b, s. f.-f, 2026a, 2026b, 2026d, 2026g).</div>
        <Sub>Prioridades estratégicas</Sub>
        <p>
          El 20-F de 2025 y el sitio de inversionistas enuncian seis prioridades (Coca-Cola FEMSA, 2026a, s. f.-k). La presentación de abril de 2026 las agrupa en tres de «crecimiento» (1 a 3) y tres «habilitadoras» (4 a 6), y enfatiza tres focos: el núcleo, Juntos+ con inteligencia artificial avanzada y la cultura (Coca-Cola FEMSA, 2026b).
        </p>
        <div className="doc-caption">Tabla 2.11. Prioridades estratégicas de KOF y su evidencia</div>
        <Prioridades />
        <ReadMore label="Ver la Tabla 2.11 como tabla">
          <DocTable columns={['Prioridad', 'Evidencia en cifras']} rows={PRIORIDADES.map((p, k) => [`${k + 1}. ${p.t}`, p.ev])} compact />
        </ReadMore>
        <div className="doc-source">Fuente: elaboración propia con base en Coca-Cola FEMSA (2026a, 2026b, 2026c, 2026d, s. f.-c).</div>
        <Sub>Sostenibilidad</Sub>
        <p>El marco de KOF tiene tres aspectos transversales y siete pilares (Coca-Cola FEMSA, 2026a):</p>
        <div className="c2-pilares wide">
          <div>
            <span className="eyebrow">Aspectos transversales</span>
            <BubbleList items={['Ética y gobernanza', 'Derechos humanos, diversidad, equidad e inclusión', 'Cultura']} />
          </div>
          <ul className="c2-pilares-list">
            {['Agua', 'Empaques y economía circular', 'Acción climática', 'Portafolio de productos', 'Abastecimiento sostenible', 'Bienestar integral del empleado', 'Desarrollo comunitario'].map((t, k) => (
              <Reveal as="li" key={t} delay={k * 0.05}>
                <span>{k + 1}</span>
                {t}
              </Reveal>
            ))}
          </ul>
        </div>
        <p>Cada botella se llena con el resultado reportado frente a su meta (Tabla 2.12):</p>
        <Medidores />
        <div className="c2-agua">
          <span className="eyebrow">Agua (uso), litros por litro de bebida</span>
          <div className="c2-agua-row">
            <span style={{ '--w': '100%' }}>
              2022 <b>1.46</b>
            </span>
            <span style={{ '--w': `${(1.35 / 1.46) * 100}%` }} className="now">
              2025 <b>1.35</b>
            </span>
          </div>
          <small className="muted">Mejora de 14.5% frente a 2018. Menos es mejor.</small>
        </div>
        <DocTable caption="Tabla 2.12. Metas y resultados de sostenibilidad de KOF" columns={['Tema', 'Meta', 'Resultado reportado']} rows={SOSTENIBILIDAD} source="Fuente: elaboración propia con base en Coca-Cola FEMSA (2026a, 2026c, 2026d, 2026b, s. f.-h, s. f.-i, s. f.-j)." compact />
        <Sub>Lectura crítica</Sub>
        <p>Contrastando la filosofía con los hechos encontramos cuatro cosas:</p>
        <ol className="c2-critica wide">
          <Reveal as="li">
            <b>Hay avance cuantificable</b>
            <p>La razón de uso de agua mejoró de 1.46 a 1.35 L/L entre 2022 y 2025, la electricidad renovable pasó de 53% a 87% entre 2021 y 2025 y las emisiones de alcance 3 ya superan la meta de reducción de 20% (−21%).</p>
          </Reveal>
          <Reveal as="li" delay={0.06}>
            <b>No todo va igual de rápido</b>
            <p>Las emisiones de alcances 1 y 2 cayeron 28% contra una meta de −50% al 2035, es decir, 56% del camino a mitad del periodo 2015–2035, y el rPET está en 27% frente a una meta de 30% a 35%.</p>
          </Reveal>
          <Reveal as="li" delay={0.12}>
            <b>Tensión entre propósito y portafolio</b>
            <p>Los refrescos son 74.7% del volumen, el de México cayó 5.2% en 2025 y en 2026 entró un IEPS más alto; sin embargo, el pilar de portafolio de productos no cuenta con una meta cuantificada en las fuentes que revisamos, por lo que no podemos evaluar su avance con datos.</p>
          </Reveal>
          <Reveal as="li" delay={0.18}>
            <b>Rapidez y excelencia no siempre coinciden con la ejecución</b>
            <p>El flujo neto de operación cayó de Ps. 42,442 M en 2024 a Ps. 30,773 M en 2025 por mayores pagos a proveedores, el desempeño operativo y los efectos de la migración a un nuevo ERP en 2024 (Coca-Cola FEMSA, 2026a). Digitalizar tiene costos de transición.</p>
          </Reveal>
        </ol>
        <Callout variant="nota" title="Dos datos en los que aún no podemos concluir">
          La meta de agua del sitio (1.35 L/L) no coincide con la del 20-F (1.26 L/L) y no pudimos conciliarla. Además, el sitio reporta que 31% del volumen es envase retornable, mientras que el 20-F habla de 26.8% del volumen de refrescos; usamos el segundo porque define su base.
        </Callout>
      </Section>

      {/* ------------------------------------------------------------ 2.4 */}
      <Section id="c2-organigrama" num="2.4" title="Organigrama general" kicker="Quién mueve la planta">
        <p>
          KOF no publica un organigrama gráfico, así que reconstruimos el de la Figura 2.7 con la página de gobierno corporativo, la del equipo directivo y la de presencia internacional del sitio de KOF (consultadas el 10 y 11 de noviembre de 2026) y con el Item 6 del 20-F (Coca-Cola FEMSA, s. f.-b, s. f.-c, s. f.-d, 2026a). Por eso es un organigrama de elaboración propia, con la estructura vigente a esas fechas. <b>Toca cada caja</b> para ver su detalle y abre o cierra las ramas.
        </p>
        <div className="doc-caption">Figura 2.7. Organigrama general de Coca-Cola FEMSA (versión interactiva)</div>
        <Organigrama />
        <ReadMore label="Ver la Figura 2.7 original">
          <Figure src="./media/fig-2-7-organigrama.jpg" caption="Figura 2.7. Organigrama general de Coca-Cola FEMSA" source="Fuente: elaboración propia con base en Coca-Cola FEMSA (s. f.-b, s. f.-c, s. f.-d, 2026a). KOF no publica organigrama gráfico." />
        </ReadMore>
        <StatGrid
          items={[
            { value: 16, label: 'consejeros', note: '9 serie A · 4 serie D · 3 serie L (máximo 21)' },
            { value: 50, suffix: '%', label: 'consejeros independientes', note: '8 de 16; los estatutos exigen al menos 25%' },
            { value: 26.1, decimals: 1, suffix: '%', label: 'mujeres', note: 'entre 16 consejeros y 7 suplentes' },
            { value: 11, label: 'reportes directos al CEO', note: 'inferencia del equipo' },
          ]}
        />
        <p>
          <b>Gobierno corporativo.</b> El Consejo de Administración puede tener hasta 21 consejeros según los estatutos y hoy tiene 16, con mandato de un año: 9 de la serie A (FEMSA), 4 de la serie D (TCCC) y 3 de la serie L (Coca-Cola FEMSA, s. f.-b, 2026a). El presidente del Consejo es José Antonio Fernández Carbajal, que también preside el consejo de FEMSA. Los estatutos exigen al menos 25% de consejeros independientes y el sitio señala a 8 de 16 (50%). En cuanto a diversidad, entre los 16 consejeros y 7 suplentes hay 26.1% de mujeres (Coca-Cola FEMSA, 2026a).
        </p>
        <ReadMore label="Más detalle del gobierno y de la alta dirección">
          <p>
            Una nota de actualización: el 20-F lista a Jennifer Kay Mann como consejera de la serie D, mientras que el sitio vigente muestra a Sedef Salingan Sahin; usamos el sitio por ser posterior y esto no modifica lo dibujado, que no detalla consejeros individuales.
          </p>
          <p>
            Tres comités del Consejo apoyan la supervisión: Auditoría (todos independientes; preside Víctor Tiburcio Celorio), Prácticas Societarias (solo independientes; preside Luis Rubio Freidberg) y Planeación y Finanzas (preside Martín Arias Yaniz), que fija los planes estratégicos y financieros, la estructura de capital y el riesgo financiero (Coca-Cola FEMSA, 2026a). Aparte existe un Comité de Sostenibilidad de la administración, que preside el director general (Coca-Cola FEMSA, s. f.-c).
          </p>
          <p>
            <b>Alta dirección.</b> Ian Marcel Craig García es el director general desde 2023. El equipo directivo que publica el sitio tiene 12 integrantes, incluido él, y asumimos que los otros 11 le reportan directamente (inferencia del equipo, pues el sitio no publica líneas de reporte). Los agrupamos en tres bloques: operaciones (COO México, Fabricio Ponce García; COO Brasil, Eduardo Pereyra Méndez; COO Latinoamérica, Aitor Ocejo Zubizarreta), funciones de negocio (Crecimiento, Planeación Estratégica, Técnico y Cadena de Suministro, y Digital y Tecnología) y funciones corporativas (Finanzas, Asuntos Corporativos, Recursos Humanos y Jurídico) (Coca-Cola FEMSA, s. f.-c, 2026a). En el nivel de país, el sitio lista a Rodrigo Anzola en Guatemala, a Jerri Liu en Nicaragua, Costa Rica y Panamá, a Carlos Alfredo González en Colombia, a Teodoro Kundig en Argentina y a Nuria Varela en Uruguay (Coca-Cola FEMSA, s. f.-d). Que dependan del COO Latinoamérica es una inferencia nuestra, porque el sitio no publica la línea de reporte.
          </p>
        </ReadMore>
        <p>
          <b>Tipo de estructura.</b> La organización combina una estructura <b>funcional</b> (finanzas, jurídico, personas, cadena de suministro, tecnología) con una <b>geográfica</b> (operaciones por país), y reporta información financiera en dos segmentos geográficos (Coca-Cola FEMSA, 2026a). La estructura sigue el peso económico: México (46.7% de los ingresos de 2025) y Brasil (28.3%) tienen cada uno un COO propio, mientras que los otros siete países consolidados, que suman cerca de 25% de los ingresos, se agrupan bajo el COO Latinoamérica.
        </p>
        <p>
          Otro dato es la rotación en la cúpula: ocho de los doce integrantes del equipo directivo, incluido el director general, asumieron su puesto en 2023 (cálculo del equipo con Coca-Cola FEMSA, s. f.-c). Varios directores de operación ingresaron a KOF entre 1996 y 2004 (Pereyra en 1996, Ponce en 1998, Ocejo en 2000, Coindreau en 2000 y Bertelloni en 2004), mientras que el director digital y de tecnología, Thiago Fernandes Vieira de Oliveira, entró en 2025 con experiencia en banca, fintech y retail (Coca-Cola FEMSA, 2026a).
        </p>
        <Callout variant="nota" title="Tramo de control e implicaciones">
          Un director general con 11 reportes directos tiene un tramo de control amplio, lo que exige reuniones de coordinación frecuentes y delegar a los COO la ejecución diaria. Para la administración estratégica esto implica tres cosas: (a) las decisiones de portafolio, como la matriz BCG por país del Capítulo IV, recaen en el director general, en Planeación Estratégica y en el Comité de Planeación y Finanzas; (b) las estrategias de Juntos+ y de tecnología dependen de una dirección (Digital y Tecnología) cuyo titular asumió en 2025; y (c) para implementar una estrategia regional habrá que actuar a través de los COO, de modo que en el Capítulo VI asignaremos responsables por rol y no solo por área.
        </Callout>
      </Section>

      {/* ------------------------------------------------------------ 2.5 */}
      <Section id="c2-modelo" num="2.5" title="Modelo considerado para la Administración Estratégica (marco teórico)" kicker="La receta del proyecto">
        <p className="lead">
          El modelo que usamos como eje del proyecto es el <b>modelo integral de administración estratégica de Fred R. David</b>, de su libro <i>Conceptos de administración estratégica</i> (David y David, 2017).
        </p>
        <p>
          David define la administración estratégica como el arte y la ciencia de formular, implementar y evaluar decisiones interfuncionales que permiten a una organización lograr sus objetivos (David y David, 2017). Su modelo organiza ese proceso en tres fases que se retroalimentan (Figura 2.8). Toca cada fase:
        </p>
        <CicloDavid />
        <Figure src="./media/fig-2-8-modelo-david.png" caption="Figura 2.8. Modelo integral de administración estratégica de Fred R. David" source="Fuente: elaboración propia con base en David y David (2017)." />
        <Sub>Las tres etapas de la formulación</Sub>
        <p>Dentro de la formulación David propone tres etapas con instrumentos analíticos específicos (David y David, 2017):</p>
        <EtapasDavid />
        <Sub>Por qué elegimos el modelo de David</Sub>
        <p>Tenemos cinco razones concretas:</p>
        <Razones />
        <DocTable caption="Tabla 2.13. Comparación de modelos de administración estratégica" columns={['Autor o modelo', 'Aporte principal', 'Por qué no es el eje del proyecto']} rows={MODELOS.map((m) => [m.a, m.ap, m.no])} source="Fuente: elaboración propia con base en las obras citadas." compact />
        <p>
          <b>Autores de apoyo.</b> Usamos a otros autores solo donde aportan una herramienta específica que la guía pide: Porter para las cinco fuerzas y la cadena de valor (Capítulo III), Ansoff para el nivel de turbulencia del entorno (Capítulo III) y Kaplan y Norton únicamente para definir y organizar los KPI de los capítulos V y VI, si procede. Con ello el marco de David es el esqueleto y los demás son piezas de apoyo.
        </p>
        <div className="doc-caption">Tabla 2.14. Relación entre los capítulos del proyecto y las etapas del modelo de David (elige una parada)</div>
        <RutaDavid />
        <ReadMore label="Ver la Tabla 2.14 como tabla">
          <DocTable columns={['Capítulo', 'Etapa o fase del modelo', 'Instrumentos y productos']} rows={CAP_DAVID.map((c) => [c.cap, c.et, c.ins])} compact />
        </ReadMore>
        <div className="doc-source">Fuente: elaboración propia con base en David y David (2017) y UPIICSA (2026).</div>
      </Section>
    </Chapter>
  )
}
