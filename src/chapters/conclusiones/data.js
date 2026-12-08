// Contenido de Conclusiones y Quiz KOF tomado del documento (fuente de verdad: public/docs/Proyecto_Final_KOF.docx)

export const CON_STATS = [
  { value: 3.09, decimals: 2, label: 'Matriz EFE', note: 'Por encima del promedio (2.50)' },
  { value: 2.71, decimals: 2, label: 'Matriz EFI', note: 'Fortaleza interna moderada' },
  { value: 3.6, decimals: 2, suffix: ' / 5', label: 'Turbulencia del entorno', note: 'Escala de Ansoff: entorno discontinuo' },
  { value: 55, decimals: 0, label: 'Plantas embotelladoras', note: '256 CEDIS y ~2.1 M puntos de venta' },
]

export const CON_BLOQUES = [
  {
    id: 'modelo',
    num: '01',
    kicker: 'Del aula al caso real',
    title: 'Cadena lógica de decisión con evidencia verificable',
    badges: ['Modelo de Fred R. David', 'EFE 3.09 · EFI 2.71', 'Turbulencia 3.60'],
    text: 'Desarrollar el análisis y diseño estratégico de Coca-Cola FEMSA, S.A.B. de C.V. (KOF) ha sido fundamental para trasladar los fundamentos teóricos de la unidad de aprendizaje Administración Estratégica —centrados en el modelo integral de formulación, implementación y evaluación de Fred R. David, complementado con herramientas como la cadena de valor de Michael Porter y la escala de turbulencia de Ansoff— a un caso real, vigente y verificable. Al optar por el supuesto de empresa existente–real con información pública auditada y oficial (como el reporte 20-F de 2025, el Informe Integrado 2025 y los resultados hasta el tercer trimestre de 2026), el equipo evitó el uso de cifras ficticias y pudo contrastar cada matriz, ponderación y calificación con evidencia concreta. Este ejercicio permitió comprobar que la administración estratégica no consiste en llenar matrices de manera mecánica ni en emitir juicios subjetivos aislados, sino en construir una cadena lógica de decisión en la que los insumos diagnósticos (EFE de 3.09, EFI de 2.71, MPC, PESTEL y turbulencia de 3.60) fundamentan estrategias coherentes (FODA cruzada, PEYEA, BCG y sustentabilidad) y orientan la planeación de escenarios y la evaluación del desempeño.',
  },
  {
    id: 'escala',
    num: '02',
    kicker: 'Fortalezas frente a tensiones',
    title: 'Escala multinacional y disciplina metodológica',
    badges: ['74.7% refrescos', '60.3% Coca-Cola', '74.9% México y Brasil', 'IEPS 2026'],
    text: 'Desde la experiencia del equipo, trabajar sobre una organización de escala multinacional —con 55 plantas embotelladoras, 256 centros de distribución, cerca de 2.1 millones de puntos de venta y más de 90,200 empleados— evidenció cómo coexisten fortalezas de alto impacto con tensiones estructurales. Por un lado, KOF muestra una notable capacidad para capitalizar oportunidades como la digitalización comercial, el crecimiento de Sudamérica y el acceso a financiamiento sostenible; por otro, enfrenta presiones reales y medibles, como el peso de los refrescos (74.7% del volumen) y la marca Coca-Cola (60.3%), la concentración de ingresos en México y Brasil (74.9%) y el choque regulatorio del IEPS en México en 2026. Asimismo, la dinámica del proyecto exigió disciplina metodológica: definir roles, establecer una jerarquía de fuentes, documentar discrepancias entre reportes oficiales y aplicar revisiones cruzadas para mantener la coherencia numérica y analítica a lo largo de todo el documento.',
  },
  {
    id: 'informatica',
    num: '03',
    kicker: 'Mirada de Ciencias de la Informática',
    title: 'Tecnología como motor estratégico y riesgo operativo',
    badges: ['Juntos+ >1.3 M usuarios', 'Advisor >70% fuerza de ventas', 'ERP 2024: Ps. 42,442 M → Ps. 30,773 M'],
    text: 'Como estudiantes de la Licenciatura en Ciencias de la Informática, este proyecto resultó especialmente revelador porque nos permitió observar la tecnología y los datos no como elementos accesorios, sino como motores estratégicos y, al mismo tiempo, como áreas sujetas a riesgos operativos. Por una parte, el despliegue de Juntos+ (con más de 1.3 millones de usuarios activos mensuales) y Juntos+ Advisor (presente en más de 70% de la fuerza de ventas) demuestra cómo la analítica comercial, la inteligencia artificial y los modelos de recomendación transforman la relación B2B con el canal tradicional y fortalecen la ejecución en el punto de venta. Por otra parte, la caída del flujo neto de operación en 2025 (de Ps. 42,442 millones a Ps. 30,773 millones), asociada entre otros factores a los efectos de la migración a un nuevo ERP en 2024, nos dejó una lección clave para nuestra formación profesional: la innovación tecnológica genera valor competitivo rápido cuando se integra al modelo de negocio, pero exige gobernanza, pruebas rigurosas, gestión del cambio y controles de continuidad para que la modernización de sistemas internos no comprometa la estabilidad operativa de la organización.',
  },
]

export const QUIZ_QUESTIONS = [
  {
    id: 'q1',
    chapter: 'Capítulo I y II',
    question: '¿Qué relación tiene Coca-Cola FEMSA (KOF) con The Coca-Cola Company (TCCC)?',
    options: [
      'KOF es dueña de la marca Coca-Cola y fabrica el concentrado',
      'KOF es un embotellador franquiciatario que compra el concentrado a TCCC',
      'Son la misma empresa operando bajo dos nombres en bolsa',
      'KOF solo distribuye bebidas en México sin plantas propias',
    ],
    answer: 1,
    explanation: 'TCCC es dueña de las marcas y proveedora exclusiva del concentrado; KOF es embotellador franquiciatario en 10 países (Cap. I y II).',
  },
  {
    id: 'q2',
    chapter: 'Capítulo I y II',
    question: '¿Cuál fue el volumen total de ventas de KOF en 2025?',
    options: [
      '2,100.0 millones de cajas unidad',
      '3,450.0 millones de cajas unidad',
      '4,150.4 millones de cajas unidad',
      '5,291.5 millones de cajas unidad',
    ],
    answer: 2,
    explanation: 'En 2025 KOF vendió 4,150.4 millones de cajas unidad (~12.3% del volumen del Sistema Coca-Cola) con ingresos de Ps. 291,746 M.',
  },
  {
    id: 'q3',
    chapter: 'Capítulo II',
    question: '¿Con qué red industrial y logística opera KOF según el reporte 20-F más reciente?',
    options: [
      '55 plantas embotelladoras y 256 centros de distribución',
      '40 plantas embotelladoras y 180 centros de distribución',
      '70 plantas embotelladoras y 310 centros de distribución',
      '27 plantas embotelladoras y 120 centros de distribución',
    ],
    answer: 0,
    explanation: 'KOF opera 55 plantas y 256 centros de distribución que atienden cerca de 2.1 millones de puntos de venta.',
  },
  {
    id: 'q4',
    chapter: 'Capítulo III',
    question: '¿Qué calificaciones obtuvo KOF en las matrices EFE y EFI del diagnóstico?',
    options: [
      'EFE 2.50 y EFI 2.50',
      'EFE 3.09 y EFI 2.71',
      'EFE 3.82 y EFI 3.60',
      'EFE 2.71 y EFI 3.09',
    ],
    answer: 1,
    explanation: 'La EFE de 3.09 muestra una respuesta externa superior al promedio (2.50), mientras la EFI de 2.71 refleja el peso de las debilidades (0.44).',
  },
  {
    id: 'q5',
    chapter: 'Capítulo III',
    question: '¿Qué puntuación obtuvo KOF en la Matriz del Perfil Competitivo (MPC) frente a Arca Continental (3.75) y GEPP (3.38)?',
    options: ['3.60', '3.75', '3.82', '3.95'],
    answer: 2,
    explanation: 'KOF encabezó la MPC con 3.82 puntos, respaldada por su escala de distribución y la plataforma digital Juntos+.',
  },
  {
    id: 'q6',
    chapter: 'Capítulo III',
    question: '¿A cuánto subió la cuota del IEPS a bebidas con azúcares añadidos en México en 2026?',
    options: [
      'De Ps. 1.6451 a Ps. 3.0818 por litro',
      'De Ps. 1.0000 a Ps. 1.5000 por litro',
      'De Ps. 2.1000 a Ps. 2.5000 por litro',
      'Se mantuvo sin cambios respecto a 2025',
    ],
    answer: 0,
    explanation: 'En 2026 el IEPS a bebidas azucaradas pasó de Ps. 1.6451 a Ps. 3.0818 por litro, convirtiéndose en el factor de mayor peso en la EFE (0.15).',
  },
  {
    id: 'q7',
    chapter: 'Capítulo III y Conclusiones',
    question: '¿Cuál fue el nivel de turbulencia del entorno obtenido por KOF en la escala de Ansoff (sobre 5)?',
    options: ['2.40 sobre 5', '3.09 sobre 5', '3.60 sobre 5', '4.50 sobre 5'],
    answer: 2,
    explanation: 'Con 3.60 sobre 5, KOF opera en un entorno discontinuo de turbulencia alta que exige monitoreo continuo y planes ajustables.',
  },
  {
    id: 'q8',
    chapter: 'Capítulo I y Conclusiones',
    question: '¿Qué alcance tiene la plataforma B2B Juntos+ de KOF?',
    options: [
      'Más de 1.3 millones de usuarios activos mensuales y Advisor en >70% de la fuerza de ventas',
      'Cerca de 400 mil usuarios activos solo en Brasil',
      'Es un sistema interno exclusivo de contabilidad y nómina',
      'Un programa piloto en menos de 10% de las rutas de México',
    ],
    answer: 0,
    explanation: 'Juntos+ supera 1.3 millones de usuarios activos mensuales y Juntos+ Advisor opera en más de 70% de la fuerza de ventas.',
  },
  {
    id: 'q9',
    chapter: 'Conclusiones y Glosario',
    question: '¿Qué ocurrió con el flujo neto de operación de KOF en 2025 tras la migración al nuevo ERP de 2024?',
    options: [
      'Aumentó de Ps. 30,773 M a Ps. 42,442 M',
      'Cayó de Ps. 42,442 M en 2024 a Ps. 30,773 M en 2025',
      'Se mantuvo estable en Ps. 35,000 M',
      'No tuvo ningún efecto operativo ni financiero',
    ],
    answer: 1,
    explanation: 'El flujo neto de operación pasó de Ps. 42,442 M a Ps. 30,773 M, lo que motivó la Política 4 de cambios tecnológicos con control.',
  },
  {
    id: 'q10',
    chapter: 'Capítulo VI',
    question: 'En el tablero de control 2027 (plan hipotético), ¿cuál es la meta de margen EBITDA ajustado y cuándo se enciende la alerta roja?',
    options: [
      'Meta 18.0% · Rojo menos de 16%',
      'Meta 20.0% · Rojo menos de 19%',
      'Meta 22.5% · Rojo menos de 21%',
      'Meta 15.0% · Rojo menos de 14%',
    ],
    answer: 1,
    explanation: 'La meta 2027 es 20.0% (verde ≥20%, amarillo 19%–19.9% y rojo <19%), y la Política 2 exige no bajar de 19% durante dos trimestres.',
  },
]
