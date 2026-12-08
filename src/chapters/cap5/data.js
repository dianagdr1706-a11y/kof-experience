// Contenido del Capítulo V tomado del documento (fuente de verdad: public/docs/Proyecto_Final_KOF.docx)

export const INTRO =
  'Este capítulo convierte las estrategias jerarquizadas del Capítulo IV en una hipótesis, objetivos medibles y tres escenarios. En el modelo de David corresponde a los objetivos a largo plazo y anuales, que son el puente entre formular e implementar (David y David, 2017). Las cifras de partida son las de 2025 y 9M26; el horizonte de los escenarios es 2027 y el de los objetivos de largo plazo, 2030.'

export const PREMISAS = [
  { k: 'Fiscal', ico: 'tax', dato: 'IEPS 2026 vigente: Ps. 3.0818/L (con azúcar) y Ps. 1.50/L (edulcorantes no calóricos)', uso: 'Se supone que las cuotas no bajan en 2027; solo el escenario pésimo agrega presión adicional', big: 'Ps. 3.0818/L' },
  { k: 'Demanda', ico: 'demand', dato: 'Volumen consolidado −1.8% en 2025 y +3.4% en 9M26; México −5.2% en 2025 y +1.0% en 9M26', uso: 'La demanda se recupera de forma moderada, no con rebote', big: '+3.4%' },
  { k: 'Precio y mezcla', ico: 'price', dato: 'Ingreso por caja unidad +2.5% en 9M26; solo +0.2% en México y Centroamérica por envases grandes', uso: 'Se supone que la mezcla seguirá limitando el precio', big: '+2.5%' },
  { k: 'Inflación', ico: 'infl', dato: '3.96% anual en la primera quincena de noviembre de 2026 (INEGI, citado por Zeta Tijuana, 2026)', uso: 'Se supone una inflación cercana a 4% en 2027, que presiona los costos y limita los aumentos de precio', big: '3.96%' },
  { k: 'Divisas', ico: 'fx', dato: 'Ingresos +10.4% sin conversión y +6.2% reportado en 9M26', uso: 'Los escenarios se expresan en pesos nominales; el pésimo supone un efecto cambiario negativo', big: '+10.4% / +6.2%' },
  { k: 'Rentabilidad', ico: 'profit', dato: 'Margen EBITDA ajustado de 20.3% (2025) y 19.9% (9M26); utilidad de operación de México y Centroamérica −8.6% y de Sudamérica +38.9% en 9M26', uso: 'Sudamérica compensa parte de la presión en México', big: '19.9%' },
  { k: 'Inversión', ico: 'capex', dato: 'Capex de Ps. 26,765 M en 2025 y de Ps. 11,384 M en 9M26 (−34.2%)', uso: 'El capex se mantiene selectivo; no hay recursos para crecer en todo a la vez', big: '−34.2%' },
  { k: 'Operación', ico: 'ops', dato: 'ERP migrado en 2024; nueva planta en el sureste solo como proyecto de largo plazo, sin fecha ni monto', uso: 'No se cuenta con la planta dentro del horizonte de 2027', big: 'ERP 2024' },
]
export const PREMISAS_FUENTE =
  'Fuente: elaboración propia con base en Coca-Cola FEMSA (2026a, 2026c), Zeta Tijuana (2026) y los Capítulos II a IV. El tipo de cambio no se proyecta con una cifra: se trata como riesgo (R2, Tabla 3.8) y se refleja en el escenario pésimo.'

export const HIPOTESIS = {
  texto:
    'Si KOF dirige su capex y su plataforma Juntos+ a ampliar agua, bebidas no carbonatadas y presentaciones accesibles, estabiliza el ERP y la logística del sureste y mantiene la disciplina financiera, entonces conservará un margen EBITDA cercano a 20%, reducirá su dependencia de los refrescos y de México y Brasil, y absorberá el IEPS 2026 sin perder participación.',
  si: [
    'Dirige su capex y su plataforma Juntos+ a ampliar agua, bebidas no carbonatadas y presentaciones accesibles',
    'Estabiliza el ERP y la logística del sureste',
    'Mantiene la disciplina financiera',
  ],
  entonces: [
    'Conservará un margen EBITDA cercano a 20%',
    'Reducirá su dependencia de los refrescos y de México y Brasil',
    'Absorberá el IEPS 2026 sin perder participación',
  ],
  apoyo:
    'La hipótesis se apoya en el diagnóstico: la EFE de 3.09 indica que KOF responde por encima del promedio al entorno, pero la EFI de 2.71 muestra que sus debilidades pesan, sobre todo la dependencia de los refrescos y de dos mercados. La PEYEA ubicó una postura agresiva cercana al origen, por lo que se recomienda un crecimiento selectivo y no una expansión indiscriminada.',
}

// base/meta numéricas solo para dibujar el avance; los textos son los del documento
export const OLP = [
  { n: 'OLP1', obj: 'Reducir la dependencia de refrescos', est: 'DO1, FA1', ind: '% del volumen en refrescos', base: '74.7% (2025)', meta: '70% o menos', b: 74.7, m: 70, unit: '%', down: true },
  { n: 'OLP2', obj: 'Proteger la rentabilidad', est: 'FA1, DO2', ind: 'Margen EBITDA ajustado', base: '20.3% (2025)', meta: '20% o más cada año', b: 20.3, m: 20, unit: '%' },
  { n: 'OLP3', obj: 'Profundizar la plataforma digital', est: 'FO1', ind: 'Usuarios activos mensuales de Juntos+', base: 'Más de 1.3 M', meta: '1.8 M', b: 1.3, m: 1.8, unit: ' M' },
  { n: 'OLP4', obj: 'Equilibrar la geografía', est: 'DA1, FO2', ind: '% de ingresos de México y Brasil', base: '74.9% (2025)', meta: '72% o menos', b: 74.9, m: 72, unit: '%', down: true },
  { n: 'OLP5', obj: 'Avanzar en sustentabilidad', est: 'FA2', ind: 'Emisiones de alcances 1 y 2 frente a 2015', base: '−28% (2025)', meta: '−38% (camino a −50% al 2035)', b: 28, m: 38, unit: '%' },
  { n: 'OLP6', obj: 'Estabilizar la operación', est: 'DO2, DA2', ind: 'Flujo neto de operación', base: 'Ps. 30,773 M (2025)', meta: 'Ps. 40,000 M o más', b: 30773, m: 40000, unit: '' },
]
export const OLP_FUENTE = 'Fuente: elaboración propia con base en los Capítulos II a IV. Las bases son de Coca-Cola FEMSA (2026a, 2026c, 2026d, s. f.-h).'

export const PERSPECTIVAS = ['Financiera', 'Cliente', 'Procesos', 'Aprendizaje y sustentabilidad']
export const KPI = [
  { p: 'Financiera', kpi: 'Ingresos (Ps. M)', base: '309,834 (2026E)*', meta: '325,500', fuente: 'Reporte trimestral', live: 'rev' },
  { p: 'Financiera', kpi: 'Margen EBITDA ajustado', base: '19.9% (9M26)', meta: '20.0%', fuente: 'Reporte trimestral', live: 'margin' },
  { p: 'Cliente', kpi: 'Usuarios activos mensuales de Juntos+', base: 'Más de 1.3 M', meta: '1.45 M', fuente: 'Informe integrado', sem: 'juntos', baseNote: 'La base solo se reporta como “más de 1.3 M”; no alcanza para ubicarla en el semáforo.' },
  { p: 'Cliente', kpi: 'Ingreso por caja unidad (Ps.)', base: '72.2 (2026E)*', meta: '74.0', fuente: 'Cálculo: ingresos entre cajas unidad', live: 'ppc' },
  { p: 'Procesos', kpi: 'Volumen total (M cajas unidad)', base: '4,291.5 (2026E)*', meta: '4,398.8', fuente: 'Reporte trimestral', live: 'vol' },
  { p: 'Procesos', kpi: '% del volumen fuera de refrescos', base: '25.3% (2025)', meta: '26.5%', fuente: 'Informe 20-F e informe integrado', sem: 'fuera', baseLight: 'rojo' },
  { p: 'Procesos', kpi: 'Incidencias de cierre y pagos posteriores al ERP', base: 'Sin medición pública', meta: 'Reducción de 50% frente al año previo', fuente: 'Bitácora interna (hipotética)', hypo: true },
  { p: 'Aprendizaje y sustentabilidad', kpi: '% de resina reciclada (rPET)', base: '27% (2025)', meta: '28%', fuente: 'Informe integrado', sem: 'rpet', baseLight: 'amarillo' },
  { p: 'Aprendizaje y sustentabilidad', kpi: 'Litros de agua por litro de bebida', base: '1.35 (2025)', meta: '1.33', fuente: 'Informe integrado', sem: 'agua', baseLight: 'amarillo' },
]
export const KPI_FUENTE =
  'Fuente: elaboración propia con base en Coca-Cola FEMSA (2026a, 2026c, 2026d). *Estimación del equipo: ingresos y volumen de 2026 = cifras de 2025 × (1 + 6.2%) y × (1 + 3.4%), según el crecimiento de 9M26; el ingreso por caja resulta de dividirlos (309,834 / 4,291.5 = 72.2).'

// Umbrales del semáforo propuestos por el equipo en la Tabla 6.4 (Cap. VI), que compara contra las metas de este capítulo
export const SEMAFORO = {
  margin: { verde: '20% o más', amarillo: '19% a 19.9%', rojo: 'Menos de 19%' },
  rev: { verde: '5% o más', amarillo: '2% a 4.9%', rojo: 'Menos de 2%' },
  vol: { verde: '2.5% o más', amarillo: '0% a 2.4%', rojo: 'Negativo' },
  fuera: { verde: '26.5% o más', amarillo: '25.5% a 26.4%', rojo: 'Menos de 25.5%' },
  juntos: { verde: '1.45 M o más', amarillo: '1.35 a 1.44 M', rojo: 'Menos de 1.35 M' },
  rpet: { verde: '28% o más', amarillo: '27%', rojo: 'Menos de 27%' },
  agua: { verde: '1.33 o menos', amarillo: '1.34 a 1.35', rojo: 'Más de 1.35' },
}

export const BASE = { rev: 309834, vol: 4291.5, margin: 19.9, ebitda: 61657 }

export const ESCENARIOS = [
  {
    id: 'pesimo',
    name: 'Pésimo',
    weather: 'storm',
    v: -1.5,
    p: 1.0,
    vol: '4,227.1',
    rev: '308,238',
    revVar: '−0.5%',
    m: 18.5,
    ebitda: '57,024',
    ebitdaVar: '−7.5%',
    prob: 25,
    revN: 308238,
    ebitdaN: 57024,
    rv: -0.5,
    ev: -7.5,
    text: 'Combina tres golpes: una devaluación fuerte en Sudamérica que reduce los ingresos reportados en pesos, nuevas medidas fiscales o de etiquetado y una falla operativa (de sistemas o de abasto de agua). El volumen cae 1.5% y el margen baja a 18.5%, con lo que el EBITDA sería de Ps. 57,024 M, unos Ps. 4,600 M menos que en 2026E.',
  },
  {
    id: 'real',
    name: 'Real',
    weather: 'cloud',
    v: 2.5,
    p: 2.5,
    vol: '4,398.8',
    rev: '325,519',
    revVar: '+5.1%',
    m: 20.0,
    ebitda: '65,104',
    ebitdaVar: '+5.6%',
    prob: 55,
    revN: 325519,
    ebitdaN: 65104,
    rv: 5.1,
    ev: 5.6,
    text: 'Es la continuación razonable de 9M26: el volumen crece a un ritmo parecido al de ese periodo (+3.4% reportado, aquí 2.5% por prudencia), el precio por caja sube lo mismo que en 9M26 (+2.5%) y el margen se mantiene en 20.0%. Supone que las estrategias FA1, DO1 y FO1 se ejecutan, aunque sus efectos apenas empiezan a notarse.',
  },
  {
    id: 'optimo',
    name: 'Óptimo',
    weather: 'sun',
    v: 4.0,
    p: 3.5,
    vol: '4,463.2',
    rev: '333,505',
    revVar: '+7.6%',
    m: 21.0,
    ebitda: '70,036',
    ebitdaVar: '+13.6%',
    prob: 20,
    revN: 333505,
    ebitdaN: 70036,
    rv: 7.6,
    ev: 13.6,
    text: 'Se logra si el consumidor mexicano absorbe el IEPS sin caer en volumen, el agua y las bebidas no carbonatadas crecen con rapidez, Juntos+ mejora el ingreso por cliente y el ERP queda estable. Los ingresos serían de Ps. 333,505 M y el EBITDA de Ps. 70,036 M.',
  },
]

export const VALOR_ESPERADO =
  'Al ponderar con las probabilidades, los ingresos esperados de 2027 son de unos Ps. 322,800 M y el EBITDA esperado de unos Ps. 64,100 M. La asimetría es relevante: la caída de margen del escenario pésimo (−1.5 puntos frente al real) pesa más que la mejora del óptimo (+1.0 punto), lo que justifica priorizar la protección del margen (FA1) sobre la expansión (FO2).'

export const ALERTAS = [
  { s: 'Volumen de México por trimestre', hacia: ['optimo', 'pesimo'], label: 'Óptimo / Pésimo', u: 'Más de +3% / menos de −2%' },
  { s: 'Ingresos con y sin efecto cambiario', hacia: ['pesimo'], label: 'Pésimo', u: 'Brecha de más de 5 puntos' },
  { s: 'Margen EBITDA trimestral', hacia: ['pesimo'], label: 'Pésimo', u: 'Menos de 19% durante dos trimestres seguidos' },
  { s: 'Participación en valor de refrescos en México (puntos base)', hacia: ['real', 'pesimo'], label: 'Real / Pésimo', u: 'Cambio negativo sostenido' },
  { s: 'Flujo neto de operación', hacia: ['pesimo'], label: 'Pésimo', u: 'Caída frente al año previo' },
]

export const CONCLUSION =
  'La propuesta estratégica queda expresada en seis objetivos a 2030, nueve KPI para 2027 y tres escenarios con probabilidades. En el escenario real KOF cerraría 2027 con ingresos de Ps. 325,519 M y un EBITDA de Ps. 65,104 M, mientras que el riesgo está más del lado del margen que del volumen. Estos resultados son proyecciones del equipo y sirven de base para el plan de implementación del Capítulo VI.'
