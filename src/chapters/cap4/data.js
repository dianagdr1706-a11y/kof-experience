// Contenido del Capítulo IV tomado del documento (fuente de verdad: public/docs/Proyecto_Final_KOF.docx)

export const INTRO = [
  'El diseño de estrategias constituye la etapa en la que Coca-Cola FEMSA (KOF) transforma los resultados de su análisis interno y externo en alternativas de acción orientadas al fortalecimiento de su posición competitiva. Para ello, se retoman los resultados de las matrices FODA, EFE y EFI, así como los principales riesgos, capacidades organizativas y condiciones del entorno identificados en el capítulo anterior.',
  'De acuerdo con el modelo integral de administración estratégica de Fred R. David, se emplearán las estrategias de integración FO, FA, DO y DA, la Matriz de Posición Estratégica y Evaluación de la Acción (PEYEA) y la Matriz del Boston Consulting Group (BCG). Asimismo, se plantearán estrategias de sustentabilidad y alternativas complementarias de crecimiento y competitividad.',
  'El análisis busca aprovechar las ventajas de KOF, particularmente su infraestructura internacional, capacidad financiera y plataforma tecnológica Juntos+, mientras se atienden sus principales vulnerabilidades: la concentración del portafolio en bebidas carbonatadas, la dependencia económica de México y Brasil, las presiones fiscales y los desequilibrios operativos.',
]

export const INGREDIENTES = [
  { k: 'Integración FO · FA · DO · DA', d: 'Cruza fortalezas y debilidades con oportunidades y amenazas.' },
  { k: 'Matriz PEYEA', d: 'Define la postura: agresiva, competitiva, conservadora o defensiva.' },
  { k: 'Matriz BCG', d: 'Clasifica las unidades de negocio por participación y crecimiento.' },
  { k: 'Sustentabilidad', d: 'Agua, economía circular, energía limpia y abastecimiento responsable.' },
  { k: 'Jerarquización', d: 'Ordena las ocho estrategias de mayor a menor prioridad.' },
]

export const FACTORES = {
  F: {
    name: 'Fortalezas',
    items: [
      ['F1', 'Liderazgo mundial en volumen, escala industrial y distribución internacional.'],
      ['F2', 'Solidez financiera, márgenes estables y capacidad de inversión.'],
      ['F3', 'Plataforma digital Juntos y aplicación de analítica comercial.'],
      ['F4', 'Avances en sustentabilidad, eficiencia hídrica y energía renovable.'],
      ['F5', 'Gobierno corporativo y experiencia en adquisiciones.'],
    ],
  },
  D: {
    name: 'Debilidades',
    items: [
      ['D1', 'Alta concentración del portafolio en refrescos y en la marca Coca-Cola.'],
      ['D2', 'Dependencia económica de México y Brasil.'],
      ['D3', 'Costos y dificultades derivados de la transición tecnológica del ERP.'],
      ['D4', 'Desequilibrios industriales y logísticos, principalmente en el sureste mexicano.'],
      ['D5', 'Complejidad laboral, tramo de control amplio y renovación directiva.'],
    ],
  },
  O: {
    name: 'Oportunidades',
    items: [
      ['O1', 'Digitalización del canal tradicional y crecimiento del comercio B2B.'],
      ['O2', 'Expansión de la demanda y rentabilidad en Sudamérica, especialmente Brasil.'],
      ['O3', 'Crecimiento de las bebidas no carbonatadas, aguas y opciones con menos azúcar.'],
      ['O4', 'Financiamiento verde y oportunidades de economía circular.'],
      ['O5', 'Consolidación regional mediante adquisiciones y alianzas.'],
    ],
  },
  A: {
    name: 'Amenazas',
    items: [
      ['A1', 'Incremento de impuestos y regulaciones sobre bebidas azucaradas y edulcoradas.'],
      ['A2', 'Inflación, volatilidad cambiaria e inestabilidad económica regional.'],
      ['A3', 'Migración del consumo hacia presentaciones familiares y competencia de precios.'],
      ['A4', 'Escasez hídrica, cambio climático y presión ambiental.'],
      ['A5', 'Restricciones contractuales con The Coca-Cola Company y volatilidad de insumos.'],
    ],
  },
}

export const MATRICES = [
  { m: 'EFE', v: 3.09, i: 'KOF responde por encima del promedio a las condiciones externas.', parts: [['Oportunidades', 1.75], ['Amenazas', 1.34]] },
  { m: 'EFI', v: 2.71, i: 'La posición interna es favorable, aunque presenta debilidades relevantes.', parts: [['Fortalezas', 2.06], ['Debilidades', 0.65]] },
]

export const RIESGOS = [
  { r: 'Presión fiscal sobre los refrescos', v: 25, tag: 'Crítica' },
  { r: 'Concentración geográfica y cambiaria', v: 20 },
  { r: 'Riesgos ambientales', v: 16 },
  { r: 'Riesgos tecnológicos', v: 16 },
]

export const PRIORIDADES = [
  'Diversificar el portafolio de productos para disminuir la dependencia de los refrescos.',
  'Fortalecer la rentabilidad de México y aprovechar el crecimiento de Sudamérica.',
  'Modernizar los procesos tecnológicos, industriales y logísticos.',
  'Consolidar las prácticas ambientales y de sustentabilidad.',
]

export const ESTRATEGIAS = [
  {
    id: 'FO1',
    q: 'FO',
    t: 'Expansión de la plataforma digital Juntos en Latinoamérica',
    short: 'Expansión digital de Juntos+',
    txt: [
      'Coca-Cola FEMSA cuenta con una infraestructura de distribución que atiende aproximadamente 2.1 millones de puntos de venta, además de la plataforma Juntos+, que supera los 1.3 millones de usuarios activos mensuales. Esta infraestructura representa una ventaja para continuar digitalizando las operaciones comerciales.',
      'Se propone ampliar las funcionalidades de Juntos+ mediante herramientas de inteligencia artificial, recomendaciones de compra, pedidos automatizados y análisis de los patrones de consumo de cada establecimiento.',
      'Asimismo, se plantea extender el uso de Juntos+ Advisor a una mayor proporción de los equipos comerciales, permitiendo que los vendedores identifiquen oportunidades de venta cruzada y recomienden productos de acuerdo con las características de cada cliente.',
    ],
    acc: [
      'Incrementar la adopción de Juntos+ entre los establecimientos del canal tradicional.',
      'Implementar recomendaciones personalizadas de productos.',
      'Aprovechar los datos de consumo para anticipar la demanda.',
      'Integrar herramientas de inteligencia artificial en la planeación comercial.',
      'Fortalecer los programas de fidelización y recompensas.',
    ],
    res: 'Incrementar las ventas por establecimiento, mejorar la retención de clientes y reducir los costos asociados con la gestión de pedidos y distribución.',
    stats: [['2.1 M', 'puntos de venta'], ['1.3 M+', 'usuarios activos mensuales']],
  },
  {
    id: 'FO2',
    q: 'FO',
    t: 'Expansión comercial mediante alianzas estratégicas y diversificación de mercados',
    short: 'Expansión mediante alianzas estratégicas',
    txt: [
      'El mercado sudamericano representa una oportunidad importante para Coca-Cola FEMSA, especialmente por el desempeño de Brasil y el crecimiento de la rentabilidad del segmento regional.',
      'Se propone fortalecer las operaciones existentes mediante alianzas comerciales, acuerdos de distribución y asociaciones con empresas complementarias. Estas acciones permitirían ampliar la cobertura de los productos de KOF y facilitar la incorporación de nuevas categorías al portafolio.',
      'La empresa podrá aprovechar su experiencia en adquisiciones y su infraestructura logística para identificar oportunidades de expansión que no requieran necesariamente la compra de otras compañías.',
    ],
    acc: [
      'Fortalecer la distribución de productos en Brasil y otros mercados sudamericanos.',
      'Identificar empresas con capacidades comerciales complementarias.',
      'Establecer alianzas para distribuir nuevas categorías de bebidas.',
      'Evaluar adquisiciones selectivas que generen beneficios operativos.',
      'Priorizar las inversiones de acuerdo con la rentabilidad y las condiciones económicas de cada país.',
    ],
    res: 'Incrementar los ingresos provenientes de Sudamérica, ampliar la cobertura comercial y aprovechar las oportunidades de crecimiento regional sin comprometer innecesariamente la estabilidad financiera.',
  },
  {
    id: 'FA1',
    q: 'FA',
    t: 'Optimización de precios, presentaciones y mezcla de productos frente a las presiones fiscales',
    short: 'Optimización de precios y mezcla de productos',
    txt: [
      'El incremento del IEPS a bebidas azucaradas en México, que pasó de Ps. 1.6451 a Ps. 3.0818 por litro en 2026, representa una amenaza directa para uno de los mercados más importantes de la organización.',
      'Se propone utilizar las herramientas de analítica comercial de Juntos+ para identificar las variaciones en la demanda, sensibilidad de precios y preferencias de los consumidores.',
      'Con esta información se podrá establecer una estructura comercial diferenciada, ofreciendo distintas presentaciones y alternativas de productos que permitan mantener la competitividad sin depender exclusivamente de incrementos en los precios.',
    ],
    acc: [
      'Fortalecer las presentaciones retornables y accesibles.',
      'Ampliar las opciones de bebidas sin azúcar y con menos azúcar.',
      'Analizar la sensibilidad de los consumidores ante los cambios de precios.',
      'Optimizar la mezcla de presentaciones individuales y familiares.',
      'Utilizar información de ventas para ajustar las estrategias comerciales por región.',
    ],
    res: 'Reducir el impacto de las disposiciones fiscales, conservar la competitividad de los productos y proteger los márgenes operativos.',
    stats: [['Ps. 1.6451', 'IEPS por litro antes'], ['Ps. 3.0818', 'IEPS por litro en 2026']],
  },
  {
    id: 'FA2',
    q: 'FA',
    t: 'Fortalecimiento de la seguridad hídrica y del abastecimiento sostenible',
    short: 'Seguridad hídrica y abastecimiento sostenible',
    txt: [
      'La producción de bebidas depende directamente de la disponibilidad de agua y de un abastecimiento constante de materias primas y materiales de empaque.',
      'KOF cuenta con avances en materia de sustentabilidad, como el uso de electricidad renovable, la planta de reciclaje PLANETA y la incorporación de materiales reciclados en sus envases.',
      'Se propone fortalecer estas iniciativas mediante un programa integral de administración de recursos que contemple el aprovechamiento eficiente del agua, la recuperación de materiales y la evaluación ambiental de los proveedores.',
    ],
    acc: [
      'Incrementar la eficiencia en el consumo de agua por litro de bebida.',
      'Fortalecer los sistemas de tratamiento y reutilización de agua.',
      'Incrementar la utilización de PET reciclado.',
      'Ampliar la participación de proveedores en programas ambientales.',
      'Implementar planes de continuidad de abastecimiento para materias primas críticas.',
      'Mantener el cumplimiento de las disposiciones ambientales y contractuales.',
    ],
    res: 'Disminuir los riesgos de interrupción de operaciones, mejorar la eficiencia en el uso de recursos y fortalecer el desempeño ambiental de la organización.',
  },
  {
    id: 'DO1',
    q: 'DO',
    t: 'Diversificación del portafolio de bebidas',
    short: 'Diversificación del portafolio',
    txt: [
      'En 2025, los refrescos representaron 74.7% del volumen de Coca-Cola FEMSA, mientras que las aguas representaron 17.0% y las bebidas no carbonatadas 8.3%.',
      'Esta composición representa una vulnerabilidad ante los cambios en las preferencias de consumo y las regulaciones fiscales.',
      'Por ello, se propone incrementar la importancia comercial de las categorías de agua, bebidas funcionales, jugos, tés, bebidas deportivas y productos con menor contenido de azúcar.',
      'La organización podrá aprovechar sus instalaciones, canales comerciales y plataforma tecnológica para introducir y posicionar estos productos en los mercados donde ya opera.',
    ],
    acc: [
      'Ampliar la distribución de productos no carbonatados.',
      'Fortalecer las marcas de agua y bebidas funcionales.',
      'Desarrollar alternativas con menos azúcar.',
      'Identificar nuevos segmentos de consumidores.',
      'Utilizar Juntos+ para analizar la aceptación de las nuevas categorías.',
      'Establecer objetivos de crecimiento específicos para cada categoría.',
    ],
    res: 'Reducir gradualmente la dependencia de los refrescos tradicionales, mejorar la diversificación de ingresos y fortalecer la capacidad de respuesta ante cambios regulatorios.',
    mix: [
      ['Refrescos', 74.7, 'var(--red)'],
      ['Aguas', 17.0, 'var(--navy)'],
      ['No carbonatadas', 8.3, 'var(--caramel)'],
    ],
  },
  {
    id: 'DO2',
    q: 'DO',
    t: 'Modernización tecnológica y optimización de la infraestructura logística',
    short: 'Modernización tecnológica y logística',
    txt: [
      'La migración al nuevo sistema ERP durante 2024 generó dificultades en los procesos administrativos y afectó el flujo neto de operación de KOF durante 2025.',
      'Por otra parte, existen desequilibrios en la infraestructura industrial, particularmente en el sureste mexicano, donde el abastecimiento desde la planta de Toluca incrementa los costos de transporte.',
      'Se propone implementar un programa de estabilización tecnológica que permita integrar los procesos de inventario, producción, distribución, compras y administración financiera.',
      'Adicionalmente, se plantea evaluar la construcción de una nueva planta embotelladora en el sureste mexicano, considerando su viabilidad económica, demanda regional, disponibilidad de agua y costos logísticos.',
    ],
    acc: [
      'Fortalecer los controles y procesos del sistema ERP.',
      'Integrar la información de inventarios, ventas y distribución.',
      'Implementar herramientas de pronóstico de demanda.',
      'Optimizar las rutas de transporte mediante analítica de datos.',
      'Evaluar la viabilidad de una nueva planta en el sureste de México.',
      'Establecer indicadores de desempeño para los procesos tecnológicos.',
    ],
    res: 'Reducir los costos logísticos, mejorar la eficiencia administrativa y evitar que futuras actualizaciones tecnológicas afecten la continuidad de las operaciones.',
  },
  {
    id: 'DA1',
    q: 'DA',
    t: 'Diversificación geográfica para reducir la concentración económica',
    short: 'Diversificación geográfica',
    txt: [
      'México y Brasil representan conjuntamente aproximadamente 74.9% de los ingresos consolidados de KOF, lo que genera una exposición importante ante problemas económicos, fiscales o cambiarios en estos mercados.',
      'Se propone fortalecer las operaciones en Colombia, Guatemala, Nicaragua, Costa Rica, Panamá, Argentina y Uruguay, identificando oportunidades específicas de crecimiento para cada territorio.',
      'La asignación de recursos deberá considerar la rentabilidad, el comportamiento del volumen de ventas, la inflación, el tipo de cambio y las condiciones regulatorias.',
    ],
    acc: [
      'Elaborar planes de crecimiento específicos por país.',
      'Fortalecer los canales de distribución en mercados de menor participación.',
      'Identificar oportunidades comerciales en categorías distintas a los refrescos.',
      'Implementar mecanismos de cobertura ante riesgos cambiarios.',
      'Establecer criterios de inversión basados en rentabilidad y riesgo.',
      'Evitar la concentración excesiva de nuevas inversiones en un solo mercado.',
    ],
    res: 'Reducir la exposición de los ingresos consolidados ante acontecimientos económicos adversos y construir una distribución geográfica más equilibrada.',
    stats: [['74.9%', 'de los ingresos: México y Brasil']],
  },
  {
    id: 'DA2',
    q: 'DA',
    t: 'Implementación de un programa integral de gestión de riesgos y continuidad operativa',
    short: 'Gestión de riesgos y continuidad operativa',
    txt: [
      'La operación internacional de KOF implica coordinar diferentes unidades geográficas, proveedores, sindicatos y contratos de embotellador.',
      'Esta complejidad puede dificultar la implementación de decisiones estratégicas, especialmente cuando existen cambios tecnológicos, fluctuaciones cambiarias o modificaciones regulatorias.',
      'Se propone desarrollar un sistema integral de gestión de riesgos que permita identificar anticipadamente los problemas y establecer responsables para atenderlos.',
    ],
    acc: [
      'Implementar protocolos de continuidad operativa.',
      'Crear mecanismos de coordinación entre los tres directores de operaciones regionales.',
      'Fortalecer los programas de negociación laboral.',
      'Establecer alertas de vencimiento y seguimiento de contratos.',
      'Monitorear la evolución de los precios de las materias primas.',
      'Desarrollar planes de contingencia ante interrupciones de abastecimiento y escasez hídrica.',
      'Mantener controles posteriores a las actualizaciones de los sistemas tecnológicos.',
    ],
    res: 'Mejorar la capacidad de respuesta ante situaciones adversas, reducir interrupciones operativas y fortalecer la coordinación entre las diferentes áreas de la empresa.',
  },
]

export const CUADRANTES = {
  FO: { a: 'F', b: 'O', name: 'Fortalezas + Oportunidades', verbo: 'Usar las fortalezas para aprovechar las oportunidades' },
  FA: { a: 'F', b: 'A', name: 'Fortalezas + Amenazas', verbo: 'Usar las fortalezas para resistir las amenazas' },
  DO: { a: 'D', b: 'O', name: 'Debilidades + Oportunidades', verbo: 'Aprovechar las oportunidades para superar las debilidades' },
  DA: { a: 'D', b: 'A', name: 'Debilidades + Amenazas', verbo: 'Reducir las debilidades y evitar las amenazas' },
}

// PEYEA: calificaciones del documento. avg = promedio que reporta el documento.
export const PEYEA = [
  {
    id: 'FF',
    name: 'Fuerza financiera',
    axis: 'y',
    avg: 4.5,
    rows: [
      ['Rentabilidad operativa', 'Margen EBITDA ajustado de 20.3% en 2025 y 19.9% en 9M26', 5],
      ['Capacidad económica', 'Ingresos de Ps. 291,746 millones en 2025', 5],
      ['Flujo de operación', 'Disminución del flujo de Ps. 42,442 millones en 2024 a Ps. 30,773 millones en 2025.', 3],
      ['Capacidad de inversión', 'Capex de Ps. 26,765 millones en 2025 y acceso a financiamiento sostenible.', 5],
    ],
  },
  {
    id: 'VC',
    name: 'Ventaja competitiva',
    axis: 'x',
    avg: -3.4,
    rows: [
      ['Escala de distribución', '55 plantas y 256 centros de distribución.', -2],
      ['Tecnología comercial', 'Más de 1.3 millones de usuarios activos en Juntos+.', -2],
      ['Dependencia del portafolio', '74.7% del volumen corresponde a refrescos.', -5],
      ['Concentración geográfica', '74.9% de los ingresos provienen de México y Brasil.', -4],
      ['Dependencia contractual', 'Compra exclusiva de concentrado a TCCC y restricciones del modelo de franquicia.', -4],
    ],
  },
  {
    id: 'FI',
    name: 'Fuerza de la industria',
    axis: 'x',
    avg: 4.5,
    rows: [
      ['Crecimiento regional', 'Incremento de 38.9% en la utilidad de operación de Sudamérica durante 9M26.', 5],
      ['Digitalización comercial', 'Oportunidad de ampliar las operaciones B2B mediante Juntos+.', 5],
      ['Diversificación del consumo', 'Crecimiento de oportunidades en aguas y bebidas no carbonatadas.', 4],
      ['Consolidación del sector', 'Posibilidad de desarrollar adquisiciones y alianzas estratégicas.', 4],
    ],
  },
  {
    id: 'EE',
    name: 'Estabilidad del entorno',
    axis: 'y',
    avg: -4,
    rows: [
      ['Presión fiscal', 'Incremento del IEPS en México durante 2026.', -5],
      ['Volatilidad económica', 'Inflación y fluctuaciones cambiarias en Latinoamérica.', -4],
      ['Riesgo ambiental', 'Escasez de agua y cambio climático.', -4],
      ['Costos de insumos', 'Volatilidad de azúcar, aluminio y resinas PET.', -4],
      ['Competencia', 'Migración hacia presentaciones familiares y presión sobre precios.', -3],
    ],
  },
]

// Coordenada que muestra la figura de la PEYEA del documento: (1.1, 0.5)
export const PEYEA_VECTOR = { x: 1.1, y: 0.5 }

export const PEYEA_FOCOS = [
  'Desarrollo de productos y categorías distintas a los refrescos tradicionales.',
  'Fortalecimiento comercial de Sudamérica.',
  'Expansión de las funcionalidades de Juntos+.',
  'Optimización de los procesos industriales y logísticos.',
  'Inversiones en sustentabilidad y economía circular.',
]

export const BCG_CATS = [
  ['Estrellas', 'alta participación y alto crecimiento.'],
  ['Vacas lecheras', 'alta participación y bajo crecimiento.'],
  ['Interrogantes', 'baja participación y alto crecimiento.'],
  ['Perros', 'baja participación y bajo crecimiento.'],
]

// Valores de la figura BCG del documento (participación en ingresos y variación de la utilidad de operación en 9M26)
export const BCG_UNITS = [
  {
    id: 'sud',
    name: 'Sudamérica',
    cat: 'Estrella',
    share: 42.5,
    growth: 38.9,
    txt: 'Se recomienda mantener y fortalecer las inversiones en infraestructura comercial, distribución, tecnología y desarrollo de productos. Brasil debe continuar siendo un mercado prioritario, sin dejar de evaluar las oportunidades existentes en Colombia, Argentina y Uruguay.',
  },
  {
    id: 'mex',
    name: 'México y Centroamérica',
    cat: 'Vaca lechera',
    share: 57.5,
    growth: -8.6,
    txt: 'Este segmento concentra la mayor parte de los ingresos de KOF. Sin embargo, el retroceso de 8.6% en la utilidad operativa durante 9M26 muestra la necesidad de mejorar su eficiencia. Se recomienda proteger su generación de ingresos mediante optimización de precios, reducción de costos logísticos, fortalecimiento de presentaciones retornables y diversificación del portafolio.',
  },
]

export const BCG_OTROS = [
  {
    cat: 'Interrogantes',
    fig: 'Países con menor contribución y crecimiento por verificar.',
    txt: 'Los países que representan una proporción menor de los ingresos consolidados deberán evaluarse individualmente para determinar su potencial de crecimiento. Se recomienda realizar estudios de rentabilidad, comportamiento del volumen, competencia y condiciones económicas antes de autorizar nuevas inversiones.',
  },
  {
    cat: 'Perros',
    fig: 'Sin unidades identificables con evidencia suficiente.',
    txt: 'No se asigna definitivamente ningún territorio a esta categoría. Un bajo peso económico no demuestra por sí mismo que un país tenga bajo crecimiento o baja participación de mercado frente a sus competidores.',
  },
]

export const SUSTENTABILIDAD = [
  {
    n: 1,
    t: 'Administración eficiente del agua',
    icon: 'agua',
    acc: [
      'Fortalecer los sistemas de tratamiento y reutilización.',
      'Reducir las pérdidas de agua durante los procesos productivos.',
      'Implementar programas de conservación en las cuencas donde opera KOF.',
      'Evaluar periódicamente el consumo hídrico de cada planta.',
    ],
  },
  {
    n: 2,
    t: 'Economía circular y materiales reciclados',
    icon: 'ciclo',
    acc: ['Incrementar el uso de PET reciclado.', 'Fortalecer la operación de la planta PLANETA.', 'Recuperar y reciclar envases después de su consumo.', 'Promover el uso de envases retornables.'],
  },
  {
    n: 3,
    t: 'Energías limpias',
    icon: 'rayo',
    acc: [
      'Mantener y ampliar el porcentaje de electricidad renovable.',
      'Identificar oportunidades de eficiencia energética.',
      'Incorporar tecnologías que reduzcan las emisiones durante la producción y distribución.',
    ],
  },
  {
    n: 4,
    t: 'Abastecimiento responsable',
    icon: 'mano',
    acc: [
      'Fortalecer los programas de capacitación a proveedores.',
      'Evaluar el cumplimiento de criterios ambientales.',
      'Trabajar directamente con los proveedores que concentran una mayor proporción de emisiones de alcance 3.',
      'Promover materiales de menor impacto ambiental.',
    ],
  },
]

export const SUS_INDICADORES = [
  ['Litros de agua utilizados por litro de bebida', 'Medir la eficiencia hídrica.'],
  ['Porcentaje de PET reciclado', 'Evaluar la incorporación de materiales reutilizados.'],
  ['Porcentaje de electricidad renovable', 'Medir la transición energética.'],
  ['Emisiones de alcance 1 y 2', 'Supervisar el desempeño climático.'],
  ['Toneladas de PET recuperadas', 'Medir el aprovechamiento de materiales.'],
  ['Porcentaje de proveedores evaluados', 'Medir la responsabilidad de la cadena de suministro.'],
]

// Orden de prioridad del documento (4.7), de mayor a menor.
export const JERARQUIA = [
  { id: 'FA1', why: 'Es la estrategia de mayor prioridad debido a la importancia del mercado mexicano y al incremento del IEPS. Su implementación permitiría proteger la rentabilidad y reducir el impacto de los cambios fiscales y de consumo.' },
  { id: 'DO1', why: 'Representa una respuesta directa a la principal debilidad de KOF. La incorporación de productos con menor contenido de azúcar y categorías no carbonatadas puede disminuir la dependencia de los refrescos tradicionales.' },
  { id: 'FA2', why: 'Se considera prioritaria por la importancia del agua y los materiales de empaque para la continuidad de las operaciones. También permite fortalecer el desempeño ambiental y las oportunidades de financiamiento sostenible.' },
  { id: 'DO2', why: 'La estabilización del ERP y la optimización de la distribución son necesarias para mejorar la eficiencia y evitar que los costos operativos continúen afectando los resultados financieros.' },
  { id: 'FO1', why: 'Debe continuar desarrollándose debido a su capacidad para fortalecer las ventas, optimizar la atención al cliente y aprovechar los datos comerciales.' },
  { id: 'FO2', why: 'Se recomienda implementar esta estrategia de manera selectiva, priorizando los mercados y proyectos que presenten mayor rentabilidad y posibilidades de crecimiento.' },
  { id: 'DA2', why: 'Su importancia radica en mejorar la capacidad de respuesta ante problemas tecnológicos, financieros, contractuales y laborales.' },
  { id: 'DA1', why: 'Se considera una estrategia de mediano y largo plazo, debido a que requiere estudios específicos de mercado, rentabilidad y condiciones económicas antes de ampliar las inversiones en otros territorios.' },
]
