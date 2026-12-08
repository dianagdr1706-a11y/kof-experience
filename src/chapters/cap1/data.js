// Contenido del Capítulo I tomado del documento (fuente de verdad: public/docs/Proyecto_Final_KOF.docx)
export const SUPUESTOS = [
  { name: 'Empresa existente–real', what: 'Se analiza una organización que opera hoy, con información pública.', pro: 'Cada cifra se verifica; las estrategias se comparan con lo que la empresa hace.', con: 'No hay acceso a información interna.', chosen: true },
  { name: 'Empresa ficticia – hipotética', what: 'Organización inventada por el equipo, con datos supuestos.', pro: 'Se pueden suponer los datos que faltan.', con: 'Todo número sería inventado; las matrices no se podrían contrastar con la realidad.' },
  { name: 'Empresa que se va a crear de cero', what: 'Proyecto nuevo, sin historia operativa.', pro: 'Libertad total de diseño.', con: 'Sin cifras históricas, las matrices EFE, EFI o PEYEA no tendrían sustento.' },
]

export const CRITERIOS = [
  { c: 'Información pública verificable', dato: 'Emisora en la BMV y la NYSE; 20-F presentado a la SEC el 15-abr-2026; Informe Integrado 2025; reporte del 3T26 publicado el 26-oct-2026.', porque: 'Permite fechar cada cifra y contrastarla con más de una fuente primaria.' },
  { c: 'Tamaño y posición en el sector', dato: 'Mayor embotellador franquiciatario de Coca-Cola del mundo por volumen; 4,150.4 millones de cajas unidad (UC) en 2025, cerca de 12.3% del volumen del Sistema.', porque: 'Un líder con competidores y reguladores identificables da material real para las fuerzas externas.' },
  { c: 'Complejidad estratégica', dato: '10 países (9 consolidados y Venezuela por método de participación), 55 plantas y 256 centros de distribución; ingresos 2025 de Ps. 291,746 M.', porque: 'Cada país aporta una «unidad de negocio» para la matriz BCG y variables distintas para PESTEL.' },
  { c: 'Coyuntura reciente', dato: 'IEPS a bebidas azucaradas de Ps. 1.6451 a Ps. 3.0818 por litro en 2026; volumen de México −5.2% en 2025 y +1.0% en 9M26.', porque: 'Hay un choque externo medible, ideal para EFE, escenarios y riesgos.' },
  { c: 'Relación con Ciencias de la Informática', dato: 'Plataforma Juntos+ (más de 1.3 millones de usuarios activos mensuales); Juntos+ Advisor en más de 70% de la fuerza de ventas; migración a un nuevo ERP en 2024 que afectó el flujo de operación de 2025.', porque: 'La transformación digital y el uso de datos e inteligencia artificial son parte de la estrategia y conectan con nuestra formación.' },
]

export const ETAPAS = [
  { name: 'Selección de la empresa', cap: 'Cap. I', in: 'La guía y los criterios de la Tabla 1.2.', out: 'El supuesto y la empresa elegida.', why: 'Es la primera porque todo lo demás depende de qué información exista.' },
  { name: 'Recopilación de información', cap: 'Cap. II', in: 'Reportes oficiales: 20-F 2025, reportes de 1T26 a 3T26, Informe Integrado 2025, sitio de KOF.', out: 'Una base de hechos con cada dato fechado y con su fuente, y el perfil de la organización.' },
  { name: 'Análisis interno y externo', cap: 'Cap. III', in: 'La base de hechos, más datos de INEGI, Banxico y SHCP.', out: 'EFE, EFI y MPC; FODA, PESTEL, nivel de turbulencia, cadena de valor, capacidades, competencias directivas y riesgos.' },
  { name: 'Diseño de estrategias', cap: 'Cap. IV', in: 'Las matrices de insumos.', out: 'Estrategias FO, FA, DO y DA, la PEYEA, la BCG, al menos una estrategia de sustentabilidad y la jerarquización.' },
  { name: 'Construcción de escenarios', cap: 'Cap. V', in: 'Las estrategias jerarquizadas y las premisas macroeconómicas.', out: 'La hipótesis estratégica, los objetivos con sus KPI y los escenarios real, óptimo y pésimo.' },
  { name: 'Implementación y evaluación', cap: 'Cap. VI', in: 'El escenario real y los objetivos.', out: 'El plan de implementación, el tablero de control y las acciones correctivas.', why: 'Esta etapa es hipotética, como lo pide la guía.' },
  { name: 'Conclusiones y entrega', cap: 'Cierre', in: 'Los seis capítulos ya revisados.', out: 'La introducción, las conclusiones, los anexos con glosario, las fuentes en APA y el documento final.' },
]

export const PASOS = [
  { t: 'Organización y reparto de roles', d: 'Seis roles (Tabla 1.3). Cada capítulo tiene un responsable de redacción y un revisor distinto; nadie revisa su propio capítulo.' },
  { t: 'Selección de fuentes', d: 'Se ordenan por confiabilidad (Tabla 1.4). Una cifra se toma de la fuente de mayor nivel que la contenga.' },
  { t: 'Construcción de la base de hechos', d: 'Cada dato con valor, unidad, periodo y fuente. Fecha de corte: reportes hasta el 3T26 (26-oct-2026) y sitios oficiales consultados el 10 y 11-nov-2026.' },
  { t: 'Verificación', d: 'Se aplican cinco criterios antes de que un dato entre a un capítulo.' },
  { t: 'Cálculo de las matrices', d: 'EFE, EFI, MPC, PEYEA, BCG y KPI en una hoja repetible. Pesos que suman 1.00, calificaciones de 1 a 4 y justificación escrita. Si dos integrantes difieren más de 0.05 en un peso, se discute y documenta.' },
  { t: 'Control de versiones', d: 'Un archivo maestro por capítulo en OneDrive (AE_KOF_CapN_vNN_iniciales) y una bitácora de cambios. Las cifras no se corrigen en copias locales.' },
  { t: 'Revisión cruzada y ensamblado', d: 'Lista de verificación: cifras contra fuente, ortografía, citas APA, coherencia entre capítulos y el «por qué» de cada decisión.' },
]

export const ROLES = [
  ['Coordinación general', 'Calendario, reparto de tareas, control de versiones y comunicación con la docente'],
  ['Responsable de información y fuentes', 'Base de hechos, verificación de cifras y registro de discrepancias'],
  ['Responsable de matrices y cálculo', 'Hojas de cálculo de EFE, EFI, MPC, PEYEA, BCG y KPI; coherencia numérica entre capítulos'],
  ['Responsable de redacción y estilo', 'Unificar redacción y ortografía; revisar que cada sección interprete y justifique'],
  ['Responsable de formato y referencias', 'Formato carta, paginación, índice, figuras, tablas y fuentes de consulta en APA 7ª edición'],
]

export const REGLAS = [
  'Toda cifra lleva unidad, periodo y fuente; sin alguna de las tres no se usa.',
  'Cuando es posible, se contrasta con una segunda fuente.',
  'Si dos fuentes oficiales difieren, se documenta la discrepancia y se usa la más reciente y auditada.',
  'Lo que calculamos nosotros se marca como «cálculo del equipo» y se muestra la fórmula.',
  'Lo que no logramos verificar no se presenta como hecho.',
]

export const FUENTES = [
  { n: 1, tipo: 'Reportes oficiales auditados o regulatorios', ej: '20-F 2025 ante la SEC; reportes trimestrales; Informe Integrado', trat: 'Base de las cifras del proyecto' },
  { n: 2, tipo: 'Sitios y presentaciones oficiales', ej: 'Sitio de KOF y de inversionistas; presentación de abril de 2026', trat: 'Con fecha de consulta; cifras leídas de gráficas se avisan' },
  { n: 3, tipo: 'Instituciones públicas', ej: 'INEGI, Banxico, SHCP/SAT, DOF, COFEPRIS, CONAGUA', trat: 'Datos macro y regulatorios para PESTEL y EFE' },
  { n: 4, tipo: 'Libros y artículos de autores de los modelos', ej: 'David y David (2017); Porter (1982, 1985, 2008)', trat: 'Definición y método de cada matriz' },
  { n: 5, tipo: 'Prensa y casas de bolsa', ej: 'Expansión, El Economista, Reuters, análisis bursátiles', trat: 'Solo contexto; si contradice al reporte oficial, se descarta' },
]

export const ALCANCE = [
  ['Análisis de KOF como empresa consolidada y por país, con información pública hasta el 3T26', 'Información interna: contratos, costos por planta, bases de datos de clientes'],
  ['Modelo de Fred R. David completo: insumos, ajuste y decisión', 'Auditoría financiera o valuación de la empresa para inversionistas'],
  ['Diseño de estrategias, escenarios y KPI con cálculos reproducibles', 'Entrevistas o encuestas a directivos, empleados o clientes de KOF'],
  ['Plan hipotético de implementación y evaluación, como pide la guía', 'Ejecución real de las estrategias o resultados observados de ellas'],
  ['Contexto de los competidores directos en cada territorio, con datos públicos', 'Análisis completo de The Coca-Cola Company, FEMSA o de otros embotelladores'],
]

export const LIMITES = [
  { t: 'Solo información pública', d: 'No tuvimos acceso a datos internos ni hicimos entrevistas. Cuando una variable es clave pero no es pública, la sustituimos por una estimación declarada.' },
  { t: 'Fecha de corte', d: 'Cifras al 3T26 publicado el 26-oct-2026 (9M26) y al cierre de 2025; sitios oficiales consultados el 10 y 11-nov-2026.' },
  { t: 'Implementación hipotética', d: 'El Capítulo VI describe cómo se implementaría y evaluaría el proyecto, pero KOF no ha adoptado nuestras estrategias.' },
  { t: 'Participación de mercado', d: 'KOF reporta solo cambios en puntos base (p. ej., +0.6 pp en valor de refrescos en México en el 1T26), no niveles absolutos. En la BCG usamos aproximaciones declaradas.' },
  { t: 'Monedas y comparabilidad', d: 'Pesos mexicanos nominales. En 9M26 los ingresos crecieron 6.2% reportado y 10.4% sin efectos de conversión; por eso priorizamos el volumen.' },
  { t: 'Venezuela', d: 'No se consolida desde el 31-dic-2017 y se reporta como inversión en acciones; sus ingresos no forman parte de las cifras consolidadas.' },
  { t: 'Impacto del IEPS', d: 'KOF no cuantificó en pesos el efecto del impuesto de 2026; cualquier monto que presentemos es una estimación del equipo.' },
]

// tipo: cap | rev | gest. from/to en semanas (1..4)
export const GANTT = [
  { a: 'Elección de empresa, roles y calendario', sem: '1', from: 1, to: 1, ent: 'Supuesto, empresa y roles definidos', rol: 'Coordinación general', resp: 'Delgadillo Ruelas Diana Gabriela', tipo: 'gest' },
  { a: 'Recopilación y verificación de fuentes', sem: '1 a 2', from: 1, to: 2, ent: 'Base de hechos validada (H1)', rol: 'Información y fuentes', resp: 'Delgadillo Ruelas Diana Gabriela', tipo: 'gest' },
  { a: 'Cap. I. Contextualización', sem: '1 a 2', from: 1, to: 2, ent: 'Capítulo I redactado', rol: 'Redacción y estilo', resp: 'Barrioluengo Romero Rodrigo Rafael', tipo: 'cap' },
  { a: 'Cap. II. La organización', sem: '1 a 2', from: 1, to: 2, ent: 'Capítulo II con figuras', rol: 'Redacción y estilo', resp: 'Barrioluengo Romero Rodrigo Rafael', tipo: 'cap' },
  { a: 'Cap. III. Análisis interno y externo', sem: '2 a 3', from: 2, to: 3, ent: 'Matrices EFE, EFI, MPC, FODA y PESTEL', rol: 'Matrices y cálculo', resp: 'Santiago Arroyo Karol Mariana (FODA, EFE, EFI); Testa López Jorge Luis (MPC, PESTEL, turbulencia); Mendoza Jacobo Erick Abner (cadena de valor, capacidades, competencias y riesgos)', tipo: 'cap' },
  { a: 'Cap. IV. Diseño de estrategias', sem: '3', from: 3, to: 3, ent: 'Estrategias, PEYEA, BCG y jerarquización', rol: 'Matrices y cálculo', resp: 'Mota González Gabriel', tipo: 'cap' },
  { a: 'Cap. V. Construcción de escenarios', sem: '3', from: 3, to: 3, ent: 'Hipótesis, KPI y tres escenarios', rol: 'Matrices y cálculo', resp: 'Delgadillo Ruelas Diana Gabriela', tipo: 'cap' },
  { a: 'Cap. VI. Implementación y evaluación', sem: '3 a 4', from: 3, to: 4, ent: 'Plan hipotético y tablero de control', rol: 'Redacción y estilo', resp: 'Delgadillo Ruelas Diana Gabriela', tipo: 'cap' },
  { a: 'Introducción, conclusiones, anexos y glosario', sem: '4', from: 4, to: 4, ent: 'Textos finales (H2: borradores completos)', rol: 'Coordinación general', resp: 'Delgadillo Ruelas Diana Gabriela (Introducción) y equipo completo (conclusiones, anexos y glosario)', tipo: 'cap' },
  { a: 'Revisión cruzada, 1.ª ronda (Cap. I a III)', sem: '3', from: 3, to: 3, ent: 'Lista de verificación firmada', rol: 'Revisor distinto al autor', resp: 'Mota González Gabriel', tipo: 'rev' },
  { a: 'Revisión cruzada, 2.ª ronda (Cap. IV a VI)', sem: '4', from: 4, to: 4, ent: 'Correcciones aplicadas (H3)', rol: 'Revisor distinto al autor', resp: 'Santiago Arroyo Karol Mariana', tipo: 'rev' },
  { a: 'Ensamblado, formato APA, índice y paginación', sem: '4', from: 4, to: 4, ent: 'Documento final', rol: 'Formato y referencias', resp: 'Mendoza Jacobo Erick Abner', tipo: 'gest' },
  { a: 'Entrega del proyecto', sem: '4', from: 4, to: 4, ent: 'Archivo final entregado (H4)', rol: 'Coordinación general', resp: 'Delgadillo Ruelas Diana Gabriela', tipo: 'gest' },
]

export const HITOS = [
  { id: 'H1', at: 1.5, t: 'Base de hechos', long: 'cierra la recopilación a mitad de la Semana 2; desde ahí la base de hechos ya no debe cambiar.' },
  { id: 'H2', at: 3.05, t: 'Borradores', long: 'borradores completos al inicio de la Semana 4.' },
  { id: 'H3', at: 3.55, t: 'Revisión', long: 'cierre de la revisión cruzada.' },
  { id: 'H4', at: 3.98, t: 'Entrega', long: 'entrega al terminar la Semana 4.' },
]
