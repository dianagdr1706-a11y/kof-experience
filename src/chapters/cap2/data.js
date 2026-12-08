// Contenido del Capítulo II tomado del documento (fuente de verdad: public/docs/Proyecto_Final_KOF.docx)

// Tabla 2.1. Línea de tiempo de Coca-Cola FEMSA. kind: origen | alianza | compra | salida | direccion | sostenible | hoy
export const HITOS = [
  { y: '1890', hito: 'Se funda en Monterrey la Cervecería Cuauhtémoc (origen de FEMSA)', rel: 'El grupo nace en manufactura y distribución de bebidas, no en refrescos', kind: 'origen' },
  { y: '1936', hito: 'Se forma VISA como holding de las empresas del grupo', rel: 'La estructura de holding permite separar y financiar negocios', kind: 'origen' },
  { y: '1979', hito: 'VISA adquiere su primera franquicia de Coca-Cola en el Valle de México', rel: 'Entrada al negocio de la marca que hoy equivale a 60.3% del volumen', kind: 'compra' },
  { y: '1991', hito: '30 de octubre: se organiza la sociedad; FEMSA transfiere las embotelladoras a FEMSA Refrescos', rel: 'Nace el vehículo corporativo que será KOF', kind: 'origen' },
  { y: '1993', hito: 'TCCC suscribe 30% del capital; FEMSA coloca 19% en la BMV y la NYSE', rel: 'Alianza con el dueño de la marca y acceso a capital público', kind: 'alianza' },
  { y: '1994', hito: 'Compra de 51% de Coca-Cola Buenos Aires', rel: 'Primer mercado fuera de México; el crecimiento será por compra', kind: 'compra' },
  { y: '1997', hito: 'Compra el resto de Coca-Cola Buenos Aires; introduce preventa y dispositivos portátiles', rel: 'Primer uso de tecnología comercial, antecedente de Juntos+', kind: 'compra' },
  { y: '2000', hito: 'Carlos Salazar Lomelín asume como director general', rel: 'Conduce la etapa de las grandes adquisiciones', kind: 'direccion' },
  { y: '2003', hito: '6 de mayo: adquiere Panamco por cerca de US$3,600 M incluyendo deuda', rel: 'Salto de escala: Centroamérica, Colombia, Venezuela, Brasil y más territorios de México', kind: 'compra', big: true },
  { y: '2006', hito: 'FEMSA compra 148 millones de acciones Serie D a TCCC y llega a 53.7% (según el 20-F 2025)', rel: 'Consolida el control de FEMSA sobre KOF', kind: 'alianza' },
  { y: '2007', hito: 'Con TCCC compra 100% de Jugos del Valle; vende la mayoría de sus marcas propias a TCCC (2007-2008)', rel: 'Entra a no carbonatadas y concentra su portafolio en marcas de TCCC', kind: 'compra' },
  { y: '2008-2010', hito: 'Compra REMIL y Agua de los Ángeles (2008), Brisa (2009) y Leão Alimentos (2010)', rel: 'Diversifica hacia aguas y té, sobre todo en Brasil y Colombia', kind: 'compra' },
  { y: '2011-2013', hito: 'Fusiones con Grupo Tampico, CIMSA, Fomento Queretano y Yoli; compra 51% de Coca-Cola Philippines; Fluminense y Spaipa en Brasil', rel: 'Consolida México y Brasil y abre un mercado en Asia', kind: 'compra' },
  { y: '2014', hito: 'John Santa María Otazua asume como director general', rel: 'Continuidad con transformación operativa y digital', kind: 'direccion' },
  { y: '2016', hito: 'Compra Vonpar (Rio Grande do Sul y Santa Catarina)', rel: 'Refuerza el sur de Brasil, la segunda operación más grande', kind: 'compra' },
  { y: '2017', hito: 'Venezuela deja de consolidarse (31 de diciembre)', rel: 'Reduce exposición a un país con riesgo extremo', kind: 'salida' },
  { y: '2018', hito: 'Vende su participación en Filipinas a TCCC; compra ABASA y Los Volcanes (Guatemala) y Monresa (Uruguay)', rel: 'Salida disciplinada tras cinco años y refuerzo de mercados rentables', kind: 'salida' },
  { y: '2020-2021', hito: 'Bono verde de US$705 M (2020); primeros bonos vinculados a sostenibilidad en México y marco ampliado con TCCC (2021)', rel: 'La sostenibilidad se integra al financiamiento', kind: 'sostenible' },
  { y: '2022', hito: 'Compra CVI Refrigerantes (Brasil) y el garrafón Cristal a Bepensa (México)', rel: 'Crecimiento en refrescos y agua en garrafón', kind: 'compra' },
  { y: '2023', hito: '1 de enero: Ian Craig García es director general; se actualiza la visión', rel: 'Nuevo equipo directivo y visión de "plataforma comercial"', kind: 'direccion' },
  { y: '2024', hito: 'Opera PLANETA (reciclaje de PET, Tabasco); integra activos y empleados de Solistica', rel: 'Economía circular y control de logística', kind: 'sostenible' },
  { y: '2025', hito: 'Gasto de capital neto de Ps. 26,765 M; seis líneas nuevas; notas por US$500 M a 10 años', rel: 'Apuesta por capacidad física y financiamiento a largo plazo', kind: 'hoy' },
  { y: '2026', hito: 'IEPS a bebidas en México; inversión de US$109.5 M en Argentina, Uruguay y Costa Rica; 3T26 con volumen récord para un tercer trimestre', rel: 'Prueba de resistencia del modelo ante un impuesto y recuperación posterior', kind: 'hoy' },
]

export const KINDS = {
  origen: { label: 'Origen y estructura', color: 'var(--caramel)' },
  alianza: { label: 'Alianza y control', color: 'var(--navy)' },
  compra: { label: 'Compra o fusión', color: 'var(--red)' },
  salida: { label: 'Salida disciplinada', color: '#6b6f76' },
  direccion: { label: 'Dirección', color: 'var(--cola-2)' },
  sostenible: { label: 'Sostenibilidad', color: 'var(--ok)' },
  hoy: { label: 'Hoy', color: 'var(--warn)' },
}

// Tabla 2.2. Directores generales de KOF
export const DIRECTORES = [
  { per: '1993-2000', n: 'Alfredo Martínez Urdal', perfil: 'Primer director general como emisora pública', short: 'Martínez Urdal', from: 1993, to: 2000 },
  { per: '2000-2014', n: 'Carlos Salazar Lomelín', perfil: 'Etapa de Panamco y de las compras en Brasil y México', short: 'Salazar Lomelín', from: 2000, to: 2014 },
  { per: '2014-2022', n: 'John Santa María Otazua', perfil: '27 años en KOF; transformación operativa y digital; expansión en Brasil, Guatemala y Uruguay', short: 'Santa María', from: 2014, to: 2023 },
  { per: '2023 a la fecha', n: 'Ian Marcel Craig García', perfil: 'En FEMSA desde 1994 y en KOF desde 2003; antes COO de Brasil y de Argentina', short: 'Craig', from: 2023, to: 2026, now: true },
]

export const PATRONES = [
  { t: 'Crecimiento por adquisiciones y fusiones', d: 'Entre 2003 y 2022 el historial de la empresa registra al menos 20 compras, fusiones y participaciones, desde Panamco hasta Cristal en garrafón (Coca-Cola FEMSA, 2026a). KOF casi nunca ha crecido solo construyendo; compra territorios, marcas y capacidad ya instalada. Si ese patrón continúa, la estrategia de M&A (prioridad 3 de la empresa, ver 2.3) seguirá siendo central.' },
  { t: 'Diversificación geográfica', d: 'KOF pasó de un país (México) a diez, con operación consolidada en nueve. Por eso el comunicado del 3T26 destaca que la diversificación geográfica «continúa generando valor»: en 9M26 la utilidad de operación de México y Centroamérica cayó 8.6% mientras que la de Sudamérica subió 38.9% (Coca-Cola FEMSA, 2026c).' },
  { t: 'Salidas disciplinadas', d: 'La empresa también sabe retirarse: vendió sus marcas propias a TCCC en 2007-2008, dejó de consolidar Venezuela en 2017, vendió Filipinas en 2018 (cinco años después de entrar) y Estrella Azul en Panamá en 2020 (Coca-Cola FEMSA, 2026a). Cada salida redujo riesgo país o complejidad del portafolio.' },
  { t: 'Dependencia de la alianza con TCCC y del control de FEMSA', d: 'Varias operaciones de marcas (Jugos del Valle en 2007 y Brisa en 2009) se hicieron junto con TCCC, y el marco de cooperación se amplió en 2021 con ejes que incluyen nuevos negocios y estrategia digital (Coca-Cola FEMSA, 2026a). Ninguna decisión de portafolio se toma sin considerar a TCCC.' },
]

// Tabla 2.3. Estructura accionaria de KOF
export const ACCIONISTAS = [
  { n: 'FEMSA (vía Compañía Internacional de Bebidas)', serie: 'A', cap: 47.2, voto: 56.0, c: 'var(--red)' },
  { n: 'The Coca-Cola Company', serie: 'D', cap: 27.8, voto: 32.9, c: 'var(--navy)' },
  { n: 'Público', serie: 'B', cap: 9.4, voto: 11.1, c: 'var(--caramel)' },
  { n: 'Público', serie: 'L (voto limitado)', cap: 15.6, voto: null, c: '#b9bec6' },
]

// Tabla 2.4. Ficha de tamaño
export const FICHA = [
  ['Empleados', 'Más de 90,200 al 31-dic-2025 (1,170 ejecutivos y 89,080 no ejecutivos); 108,840 incluyendo 18,590 trabajadores no empleados'],
  ['Sindicalización', '65.8% de los empleados; 212 contratos colectivos con 111 sindicatos'],
  ['Plantas y centros de distribución', '55 plantas y 256 centros de distribución (137 en México)'],
  ['Puntos de venta', 'Cerca de 2.1 millones; 268 millones de consumidores atendidos al día'],
  ['Volumen 2025', '4,150.4 millones de cajas unidad (−1.8%); 24,812.9 millones de transacciones'],
  ['Ingresos 2025', 'Ps. 291,746 M (+4.3%); utilidad bruta Ps. 133,176 M; utilidad neta consolidada Ps. 25,016 M'],
  ['EBITDA ajustado 2025', 'Ps. 59,110 M, unos US$3.3 mil millones (margen de 20.3%)'],
  ['Valor de mercado', 'Cerca de US$19.9 mil millones (cierre de 2025)'],
  ['Acumulado 9M26', 'Ingresos Ps. 227,190 M (+6.2%); volumen 3,160.0 M de cajas unidad (+3.4%); EBITDA ajustado Ps. 45,213 M (+10.4%)'],
]

// Tabla 2.5. Criterios para clasificar el tamaño
export const CRITERIOS_TAMANO = [
  ['Personal ocupado (DOF, 2009)', 'Mediana industria: hasta 250 trabajadores', 'Más de 90,200 empleados, unas 360 veces ese tope', 'Supera cualquier estrato oficial'],
  ['Posición en el Sistema Coca-Cola', 'Participación en el volumen total del Sistema', 'Cerca de 12.3% en 2025; mayor embotellador franquiciatario del mundo', 'Líder de su categoría'],
  ['Escala frente a otro embotellador', 'Arca Continental: ventas 2025 de Ps. 247,926 M', 'KOF vende 1.18 veces lo que Arca (Ps. 291,746 M)', 'Mayor que su par mexicano'],
  ['Escala financiera', 'Capitalización y EBITDA', 'Cerca de US$19.9 mil millones y US$3.3 mil millones', 'Escala de gran corporativo cotizado'],
]

// Figura 2.2. Ingresos (Ps. miles de millones) y margen EBITDA ajustado
export const INGRESOS = [
  { y: '2021', v: 194.8, m: 19.9 },
  { y: '2022', v: 226.7, m: 19.0 },
  { y: '2023', v: 245.1, m: 18.9, g: 8.1 },
  { y: '2024', v: 279.8, m: 20.1, g: 14.2 },
  { y: '2025', v: 291.7, m: 20.3, g: 4.3, hi: 'navy' },
]
export const INGRESOS_9M = [
  { y: '9M25', v: 214.0, m: 19.1 },
  { y: '9M26', v: 227.2, m: 19.9, g: 6.2, hi: 'red' },
]

// Tabla 2.6. Contratos de embotellador por territorio
export const CONTRATOS = [
  ['México', '4 (Valle de México y Sureste; Bajío y Golfo)', 'Junio de 2033 (Valle de México y Sureste) y mayo de 2035 (Bajío y Golfo)'],
  ['Brasil', '1', 'Abril de 2034'],
  ['Guatemala', '3', 'Abril de 2028 (2 contratos) y marzo de 2035'],
  ['Argentina', '1', 'Septiembre de 2034'],
  ['Colombia', '2', 'Junio de 2034'],
  ['Costa Rica', '1', 'Septiembre de 2027'],
  ['Nicaragua', '1', 'Mayo de 2026'],
  ['Panamá', '1', 'Noviembre de 2034'],
  ['Uruguay', '1', 'Junio de 2028'],
  ['Venezuela (no consolidada)', '1', 'Agosto de 2026'],
]

// Tabla 2.7. Presencia por país al 31-dic-2025
export const PRESENCIA = [
  ['México', '27', '137', '818', '2,013.6', '48.5%'],
  ['Guatemala, Nicaragua, Costa Rica y Panamá', '7', '37', '252', '378.1', '9.1%'],
  ['Colombia', '7', '23', '431', '349.4', '8.4%'],
  ['Brasil', '11', '53', '498', '1,178.0', '28.4%'],
  ['Argentina', '2', '3', '58', '178.8', '4.3%'],
  ['Uruguay', '1', '3', '24', '52.3', '1.3%'],
  ['Total consolidado', '55', '256', '2,081', '4,150.4', '100%'],
]

// Figura 2.3. Peso de cada país en volumen e ingresos, 2025
export const PESO_PAISES = [
  { n: 'México', vol: 48.5, ing: 46.7 },
  { n: 'Brasil', vol: 28.4, ing: 28.3 },
  { n: 'Colombia', vol: 8.4, ing: 7.9 },
  { n: 'Guatemala', vol: 4.8, ing: 5.8 },
  { n: 'Nicaragua, C. Rica y Panamá', vol: 4.3, ing: 5.7 },
  { n: 'Argentina', vol: 4.3, ing: 3.8 },
  { n: 'Uruguay', vol: 1.3, ing: 1.9 },
]

// Mapa: datos por país del documento (Tablas 2.6 y 2.7, Figura 2.3, Figura 2.7 y texto de 2.2.4)
const CA = { grupo: 'Guatemala, Nicaragua, Costa Rica y Panamá', plantas: 7, cd: 37, pdv: '252 mil' }
export const PAISES = {
  MX: { n: 'México', seg: 'México y Centroamérica', cob: 'Parcial (centro, sureste y noreste)', plantas: 27, cd: 137, pdv: '818 mil', vol: '2,013.6', volPct: 48.5, ingPct: 46.7, contratos: '4 (Valle de México y Sureste; Bajío y Golfo)', vence: 'Junio de 2033 y mayo de 2035', resp: 'COO México: Washington Fabricio Ponce García', extra: '4 territorios: Valle de México, Sureste, Bajío y Golfo. El sureste se abastece desde la planta de Toluca; una nueva planta en esa región es un proyecto a largo plazo, sin ubicación, monto ni fecha.', vxp: '75' },
  GT: { n: 'Guatemala', seg: 'México y Centroamérica', cob: 'Parcial', ...CA, vol: '197.8', volPct: 4.8, ingPct: 5.8, contratos: '3', vence: 'Abril de 2028 (2 contratos) y marzo de 2035', resp: 'Dirección de país: Rodrigo Anzola', extra: 'Pesa más en ingresos que en volumen: precio por caja superior al promedio.' },
  NI: { n: 'Nicaragua', seg: 'México y Centroamérica', cob: 'Nacional', ...CA, vol: '180.3', volLabel: 'Nicaragua, Costa Rica y Panamá', volPct: 4.3, ingPct: 5.7, contratos: '1', vence: 'Mayo de 2026 (vencido en 2026; regla general: prórroga automática por 10 años)', resp: 'Dirección de país (Nic., C. Rica y Panamá): Jerri Liu', extra: 'Centroamérica Sur pesa más en ingresos que en volumen.' },
  CR: { n: 'Costa Rica', seg: 'México y Centroamérica', cob: 'Nacional', ...CA, vol: '180.3', volLabel: 'Nicaragua, Costa Rica y Panamá', volPct: 4.3, ingPct: 5.7, contratos: '1', vence: 'Septiembre de 2027', resp: 'Dirección de país (Nic., C. Rica y Panamá): Jerri Liu', extra: 'Aquí KOF también distribuye las cervezas de ABI. Parte de la inversión de US$109.5 M de 2026.' },
  PA: { n: 'Panamá', seg: 'México y Centroamérica', cob: 'Nacional', ...CA, vol: '180.3', volLabel: 'Nicaragua, Costa Rica y Panamá', volPct: 4.3, ingPct: 5.7, contratos: '1', vence: 'Noviembre de 2034', resp: 'Dirección de país (Nic., C. Rica y Panamá): Jerri Liu', extra: 'En 2020 KOF vendió Estrella Azul en Panamá (salida disciplinada).' },
  CO: { n: 'Colombia', seg: 'Sudamérica', cob: 'Parcial', plantas: 7, cd: 23, pdv: '431 mil', vol: '349.4', volPct: 8.4, ingPct: 7.9, contratos: '2', vence: 'Junio de 2034', resp: 'Dirección de país: Carlos Alfredo González', extra: 'Llegó con Panamco (2003); Brisa (2009) diversificó hacia aguas.' },
  BR: { n: 'Brasil', seg: 'Sudamérica', cob: 'Parcial', plantas: 11, cd: 53, pdv: '498 mil', vol: '1,178.0', volPct: 28.4, ingPct: 28.3, contratos: '1', vence: 'Abril de 2034', resp: 'COO Brasil: Eduardo Pereyra Méndez', extra: '93.9 millones de consumidores (Figura 2.7). Segunda operación más grande; reforzada con Vonpar (2016) y CVI Refrigerantes (2022).', vxp: '107' },
  AR: { n: 'Argentina', seg: 'Sudamérica', cob: 'Parcial', plantas: 2, cd: 3, pdv: '58 mil', vol: '178.8', volPct: 4.3, ingPct: 3.8, contratos: '1', vence: 'Septiembre de 2034', resp: 'Dirección de país: Teodoro Kundig', extra: 'Primer mercado fuera de México (1994). Pesa menos en ingresos que en volumen por la inflación y el tipo de cambio.' },
  UY: { n: 'Uruguay', seg: 'Sudamérica', cob: 'Nacional', plantas: 1, cd: 3, pdv: '24 mil', vol: '52.3', volPct: 1.3, ingPct: 1.9, contratos: '1', vence: 'Junio de 2028', resp: 'Dirección de país: Nuria Varela', extra: 'Monresa se compró en 2018. Parte de la inversión de US$109.5 M de 2026.' },
  VE: { n: 'Venezuela', seg: 'No consolidada (inversión por método de participación)', cob: '—', plantas: 3, cd: 16, pdv: '147,670', vol: null, volPct: null, ingPct: null, contratos: '1', vence: 'Agosto de 2026 (vencido en 2026; estatus no verificado)', resp: 'Dirección de país: Francisco Silva', extra: 'No se consolida desde el 31-dic-2017; sus ingresos no forman parte de las cifras consolidadas.', noCons: true },
}

// Mezcla y portafolio (2.2.5)
export const MEZCLA = [
  { n: 'Refrescos', v: 74.7, c: 'var(--red)' },
  { n: 'Aguas (incluye garrafón)', v: 17.0, c: 'var(--navy-soft)' },
  { n: 'No carbonatadas', v: 8.3, c: 'var(--warn)' },
]

// Tabla 2.8. Portafolio principal de marcas distribuidas en 2025. shape: contour | can | pet | tall | jug | box
export const PORTAFOLIO = [
  {
    cat: 'Colas',
    desc: 'Coca-Cola con sus versiones sin y con bajo azúcar: 60.3% del volumen de 2025.',
    marcas: [
      ['Coca-Cola', 'contour', '#e41e2b'],
      ['Coca-Cola Zero', 'can', '#111111'],
      ['Coca-Cola Light', 'can', '#c9ccd1'],
    ],
  },
  {
    cat: 'Refrescos de sabor',
    desc: 'Junto con las colas, los refrescos son 74.7% del volumen.',
    marcas: [
      ['Ameyal', 'pet', '#d9a400'],
      ['Crush', 'can', '#f27a00'],
      ['Escuis', 'pet', '#ff8c1a'],
      ['Fanta', 'pet', '#ff7a00'],
      ['Fresca', 'can', '#9ccf3a'],
      ['Kuat', 'pet', '#1f8a3b'],
      ['Mundet', 'contour', '#b4122b'],
      ['QuAtro', 'pet', '#e8456b'],
      ['Schweppes', 'can', '#f3c623'],
      ['Sprite', 'pet', '#00a651'],
      ['Yoli', 'pet', '#3cb44b'],
    ],
  },
  {
    cat: 'No carbonatadas',
    desc: 'Jugos, té, bebidas deportivas, energéticas y lácteos: 8.3% del volumen.',
    marcas: [
      ['AdeS', 'box', '#7b4fa0'],
      ['Cepita', 'box', '#ff9e1b'],
      ['Delaware', 'pet', '#c0392b'],
      ['Del Valle', 'box', '#f5a623'],
      ['Fuze Tea', 'tall', '#c47a2c'],
      ['Fury', 'can', '#8e44ad'],
      ['Hi-C', 'box', '#e84393'],
      ['Leão', 'tall', '#2e7d32'],
      ['Monster', 'can', '#1b1b1b'],
      ['Powerade', 'tall', '#1e88e5'],
      ['Santa Clara', 'box', '#2b5fa8'],
      ['Valle Frut', 'pet', '#f39c12'],
    ],
  },
  {
    cat: 'Aguas',
    desc: 'Aguas, incluido el garrafón de 20 litros: 17.0% del volumen.',
    marcas: [
      ['Alpina', 'pet', '#4fb3e8'],
      ['Aquarius', 'pet', '#6ec6f0'],
      ['Benedictino', 'pet', '#3a8fd6'],
      ['Brisa', 'pet', '#47a9e0'],
      ['Ciel', 'jug', '#1f6fd1'],
      ['Crystal', 'pet', '#7fc4ee'],
      ['Dasani', 'pet', '#2b7de9'],
      ['Manantial', 'pet', '#5bb0e6'],
      ["Seagram's", 'can', '#c8a24a'],
      ['Smartwater', 'tall', '#9ec9e8'],
      ['Topo Chico', 'contour', '#2f8f6f'],
      ['Vitale', 'pet', '#57b8d9'],
    ],
  },
]

// Tabla 2.9. Propósito, misión y visión
export const FILOSOFIA = [
  { el: 'Propósito', txt: 'Refrescar al mundo en cualquier momento y lugar', ev: '268 millones de consumidores atendidos y presencia en 10 países' },
  { el: 'Misión', txt: 'Satisfacer con excelencia a los consumidores de bebidas', ev: 'Volumen récord de 1,089.8 M de cajas en el 3T26 (+5.3%)' },
  { el: 'Visión (actualizada en 2023)', txt: 'Ser la plataforma comercial preferida y aliada de crecimiento de clientes y socios, impulsando un futuro sostenible', ev: 'Juntos+ con más de 1.3 millones de usuarios activos mensuales' },
]

// Tabla 2.10. Principios de KOF y evidencia observable
export const PRINCIPIOS = [
  { q: '¿En qué debemos pensar siempre?', p: ['Poner al cliente primero'], ev: 'Premia Juntos+ con 1.6 millones de clientes inscritos; Juntos+ Advisor en más de 70% de la fuerza de ventas' },
  { q: '¿Quién está en el corazón de KOF?', p: ['Valorar a nuestra gente', 'Actuar como fundador', 'Hacer lo correcto', 'Mentalidad de crecimiento', 'Seguridad psicológica'], ev: 'Tasa de incidentes con tiempo perdido −38% desde 2023; 32.3% de mujeres en liderazgo; 8 de 16 consejeros independientes' },
  { q: '¿Qué y cómo queremos hacer las cosas?', p: ['Operar con excelencia', 'Tecnología e innovación', 'Actuar con rapidez', 'Entregar resultados'], ev: 'EBITDA ajustado de Ps. 59,110 M (20.3% de margen) en 2025; migración a un nuevo ERP en 2024' },
]

// Tabla 2.11. Prioridades estratégicas
export const PRIORIDADES = [
  { t: 'Hacer crecer el núcleo', g: 'crecimiento', ev: 'Coca-Cola es 60.3% del volumen; volumen total +3.4% en 9M26 después de −1.8% en 2025' },
  { t: 'Plataforma comercial preferida', g: 'crecimiento', ev: 'Más de 1.3 millones de usuarios activos mensuales; 1.6 millones de clientes en Premia Juntos+' },
  { t: 'M&A disciplinado', g: 'crecimiento', ev: 'Compra de CVI Refrigerantes y de Cristal (2022); salida de Filipinas (2018)' },
  { t: 'Infraestructura y digitalización', g: 'habilitadora', ev: 'Capex 2025 de Ps. 26,765 M; 6 líneas nuevas en 2025; capex 9M26 de Ps. 11,384 M (−34.2%)' },
  { t: 'Cultura centrada en el cliente', g: 'habilitadora', ev: '10 de los 11 directores que acompañan al CEO asumieron su cargo en 2023 o después; solo el COO México es anterior (2019)' },
  { t: 'Futuro sostenible', g: 'habilitadora', ev: '87% de electricidad renovable en 2025; 27% de resina reciclada en empaque primario' },
]

// Tabla 2.12. Metas y resultados de sostenibilidad
export const SOSTENIBILIDAD = [
  ['Agua (uso)', 'Razón de 1.35 L por litro de bebida en 2026 (el 20-F menciona 1.26 como indicador del bono vinculado)', '1.35 L/L en 2025 (1.46 en 2022); mejora de 14.5% frente a 2018'],
  ['Agua (reposición)', 'Reponer 100% del agua usada en productos y por sitio prioritario al 2035', 'Más de 193.8 mil hectáreas con impacto positivo; en 2024 repuso más de 100%'],
  ['PET reciclado', '30% a 35% de resina reciclada al 2035', '27% de rPET en empaque primario en 2025; planta PLANETA de ~50,000 t/año'],
  ['Emisiones alcances 1 y 2', '−50% al 2035 contra 2015', '−28% en 2025'],
  ['Emisiones alcance 3', '−20% al 2035 contra 2015', '−21% en 2025'],
  ['Energía renovable', 'Sin meta publicada en las fuentes revisadas', '87% de la electricidad en 2025 (53% en 2021)'],
  ['Evaluación externa', 'No aplica', '82 de 100 en el S&P Global CSA 2026 (+12 puntos en dos años)'],
]

// Medidores visuales construidos con la Tabla 2.12 (avance = resultado / meta, cálculo del equipo cuando se indica)
export const GAUGES = [
  { t: 'Emisiones alcances 1 y 2', res: 28, meta: 50, unit: '% de reducción', note: 'Meta −50% al 2035. 56% del camino (cálculo del equipo).' },
  { t: 'Emisiones alcance 3', res: 21, meta: 20, unit: '% de reducción', note: 'Meta −20% al 2035: ya superada.' },
  { t: 'PET reciclado (rPET)', res: 27, meta: 30, unit: '% en empaque', note: 'Meta 30% a 35% al 2035 (se dibuja contra el mínimo, 30%).' },
  { t: 'Electricidad renovable', res: 87, meta: 100, unit: '% de la electricidad', note: '53% en 2021. Sin meta publicada (la escala es 100%).' },
  { t: 'S&P Global CSA 2026', res: 82, meta: 100, unit: 'de 100 puntos', note: '+12 puntos en dos años.' },
]

// Organigrama (Figura 2.7). dashed = relación inferida por el equipo
export const ORG = {
  id: 'asamblea',
  t: 'Asamblea de accionistas',
  s: 'FEMSA 47.2% · TCCC 27.8% · público 25.0%',
  d: 'Máximo órgano. FEMSA y TCCC suman 75.0% del capital y 88.9% de los votos (suma del equipo) y operan bajo un convenio de accionistas enmendado en 2010.',
  children: [
    {
      id: 'consejo',
      t: 'Consejo de Administración',
      s: '16 consejeros (9 serie A, 4 D, 3 L)',
      d: 'Hasta 21 consejeros según los estatutos; hoy 16, con mandato de un año. Presidente: José Antonio Fernández Carbajal, que también preside el consejo de FEMSA. Los estatutos exigen al menos 25% de independientes y el sitio señala a 8 de 16 (50%). Entre los 16 consejeros y 7 suplentes hay 26.1% de mujeres.',
      side: [
        { id: 'c-aud', t: 'Comité de Auditoría', s: 'Presidente: Víctor Tiburcio Celorio', d: 'Todos sus miembros son independientes.' },
        { id: 'c-ps', t: 'Comité de Prácticas Societarias', s: 'Presidente: Luis Rubio Freidberg', d: 'Solo independientes.' },
        { id: 'c-pf', t: 'Comité de Planeación y Finanzas', s: 'Presidente: Martín Arias Yaniz', d: 'Fija los planes estratégicos y financieros, la estructura de capital y el riesgo financiero.' },
      ],
      children: [
        {
          id: 'ceo',
          t: 'Director General (CEO)',
          s: 'Ian Marcel Craig García',
          d: 'Director general desde 2023. El equipo directivo publicado tiene 12 integrantes, incluido él; asumimos que los otros 11 le reportan directamente (inferencia del equipo). Tramo de control amplio: exige coordinación frecuente y delegar a los COO la ejecución diaria.',
          side: [{ id: 'c-sos', t: 'Comité de Sostenibilidad', s: 'De la administración; lo preside el CEO', d: 'Comité de la administración, aparte de los comités del Consejo.', dashed: true }],
          children: [
            {
              id: 'ops',
              t: 'Operaciones',
              group: true,
              d: 'Estructura geográfica: México (46.7% de los ingresos de 2025) y Brasil (28.3%) tienen cada uno un COO propio; los otros siete países consolidados, cerca de 25% de los ingresos, se agrupan bajo el COO Latinoamérica.',
              children: [
                { id: 'coo-mx', t: 'COO México', s: 'Washington Fabricio Ponce García', d: 'En KOF desde 1998. Operación México: 27 plantas · 137 CD · 4 territorios (Valle de México, Sureste, Bajío y Golfo).' },
                { id: 'coo-br', t: 'COO Brasil', s: 'Eduardo Pereyra Méndez', d: 'En KOF desde 1996. Operación Brasil: 11 plantas · 53 CD · 498 mil puntos de venta · 93.9 millones de consumidores.' },
                {
                  id: 'coo-la',
                  t: 'COO Latinoamérica',
                  s: 'Aitor Ocejo Zubizarreta',
                  d: 'En KOF desde 2000. Que las direcciones por país dependan de este COO es una inferencia del equipo: el sitio lista a los directores por país, no su línea de reporte.',
                  children: [
                    { id: 'p-gt', t: 'Guatemala', s: 'Rodrigo Anzola', dashed: true },
                    { id: 'p-ca', t: 'Nic., C. Rica y Panamá', s: 'Jerri Liu', dashed: true },
                    { id: 'p-co', t: 'Colombia', s: 'Carlos A. González', dashed: true },
                    { id: 'p-ar', t: 'Argentina', s: 'Teodoro Kundig', dashed: true },
                    { id: 'p-uy', t: 'Uruguay', s: 'Nuria Varela', dashed: true },
                    { id: 'p-ve', t: 'Venezuela*', s: 'Francisco Silva', d: 'Inversión no consolidada desde el 31-dic-2017.', dashed: true },
                  ],
                },
              ],
            },
            {
              id: 'neg',
              t: 'Funciones de negocio',
              group: true,
              d: 'Las estrategias de Juntos+ y de tecnología dependen de la dirección Digital y Tecnología, cuyo titular asumió en 2025.',
              children: [
                { id: 'f-crec', t: 'Director de Crecimiento', s: 'Nicolás Bertelloni', d: 'En KOF desde 2004.' },
                { id: 'f-plan', t: 'Director de Planeación Estratégica', s: 'Gabriel Coindreau Montemayor', d: 'En KOF desde 2000. Las decisiones de portafolio (BCG por país, Cap. IV) recaen en el CEO, en Planeación Estratégica y en el Comité de Planeación y Finanzas.' },
                { id: 'f-tec', t: 'Director Técnico y de Cadena de Suministro', s: 'Manuel Felipe Rodríguez Chávez' },
                { id: 'f-dig', t: 'Director Digital y de Tecnología', s: 'Thiago Fernandes Vieira de Oliveira', d: 'Entró en 2025 con experiencia en banca, fintech y retail.' },
              ],
            },
            {
              id: 'corp',
              t: 'Funciones corporativas',
              group: true,
              children: [
                { id: 'f-cfo', t: 'Director de Finanzas (CFO)', s: 'Gerardo Cruz Celaya', d: 'En la llamada del 3T26 anunció una futura planta en el sureste de México, sin ubicación, monto ni fecha.' },
                { id: 'f-ac', t: 'Director de Asuntos Corporativos', s: 'Catherine Reuben Hatounian' },
                { id: 'f-rh', t: 'Director de Recursos Humanos (Personas)', s: 'Antonio Díaz-Caneja Guillen' },
                { id: 'f-jur', t: 'Director Jurídico (CLO)', s: 'Camila Lopes Amaral Westin Pereira' },
              ],
            },
          ],
        },
      ],
    },
  ],
}

// 2.5 Modelo de David (Figura 2.8)
export const DAVID_FORM = ['Visión y misión', 'Auditoría externa', 'Auditoría interna', 'Objetivos a largo plazo', 'Generar, evaluar y elegir estrategias']
export const DAVID_ETAPAS = [
  { t: 'Etapa 1. Insumos', tools: 'EFE · EFI · MPC', cap: 'cap3', capL: 'Cap. III', d: 'Resume la información con tres matrices. La EFE (factores externos) y la EFI (factores internos) asignan a cada factor un peso (los pesos suman 1.00) y una calificación de 1 a 4; la suma ponderada va de 1.0 a 4.0 y el promedio es 2.5. La MPC compara a la empresa con sus rivales en factores críticos de éxito.' },
  { t: 'Etapa 2. Ajuste', tools: 'FODA · PEYEA · BCG · Matriz IE', cap: 'cap4', capL: 'Cap. IV', d: 'Combina los insumos para generar alternativas: la FODA produce estrategias FO, FA, DO y DA; la PEYEA califica fortaleza financiera y de la industria de +1 a +6, y estabilidad del entorno y ventaja competitiva de −1 a −6, para ubicar una postura agresiva, conservadora, defensiva o competitiva; la BCG cruza participación relativa de mercado y crecimiento de la industria para clasificar unidades como estrellas, vacas, interrogantes o perros. Si procede, se agregan la matriz IE y la de la gran estrategia.' },
  { t: 'Etapa 3. Decisión', tools: 'Matriz cuantitativa (MPEC), si procede', cap: 'cap4', capL: 'Cap. IV', d: 'La MPEC (matriz de la planeación estratégica cuantitativa) estima el atractivo relativo de las estrategias alternativas; la usaremos, si procede, para la jerarquización del Capítulo IV.' },
]
export const DAVID_FASES = [
  { t: 'Formulación', d: 'Definir la visión y la misión, hacer la auditoría externa (oportunidades y amenazas) y la interna (fortalezas y debilidades), fijar objetivos a largo plazo y generar, evaluar y seleccionar estrategias.', cap: 'Cap. III y IV' },
  { t: 'Implementación', d: 'Convierte las estrategias en objetivos anuales, políticas, motivación del personal y asignación de recursos; estructura y cultura de apoyo a la estrategia.', cap: 'Cap. V y VI' },
  { t: 'Evaluación', d: 'Revisa los factores internos y externos que sustentan las estrategias, mide el desempeño (KPI) y toma acciones correctivas.', cap: 'Cap. VI' },
]
export const RAZONES = [
  { t: 'Coincide con lo que pide la guía', d: 'El Capítulo III pide EFE, EFI y MPC y el IV pide FODA, PEYEA y BCG: son precisamente las matrices de David. Con otro autor tendríamos que importar piezas de varios marcos y justificar cómo encajan.' },
  { t: 'Es cuantitativo y verificable', d: 'Los pesos, las calificaciones y los puntajes permiten explicar e interpretar cada resultado. KOF publica suficientes datos (ingresos, volumen, márgenes y variaciones de participación por país) para sustentar cada peso con una cifra.' },
  { t: 'Cubre el proceso completo', d: 'La guía pide diagnóstico, estrategias, escenarios, implementación y evaluación; el modelo de David tiene esas tres fases, de modo que los capítulos I a VI siguen una sola lógica (Tabla 2.14).' },
  { t: 'Sirve para una empresa de varios territorios', d: 'La BCG permite evaluar a cada país como unidad de negocio y la PEYEA ubica la postura global de KOF, que opera en 10 países con dos segmentos de reporte.' },
  { t: 'Evita saltarse el diagnóstico', d: 'Su orden (insumos, ajuste, decisión) nos impide proponer estrategias antes de tener la evidencia. Su límite, la subjetividad de las calificaciones, lo mitigamos con justificaciones escritas con datos de KOF y con la doble asignación de pesos descrita en el Capítulo I.' },
]

// Tabla 2.13. Comparación de modelos
export const MODELOS = [
  { a: 'Porter', ap: 'Cinco fuerzas y cadena de valor para analizar la industria y la ventaja competitiva (Porter, 1982, 1985, 2008)', no: 'No cubre implementación ni evaluación, ni incluye EFE, EFI o PEYEA' },
  { a: 'Kaplan y Norton', ap: 'Cuadro de mando integral con cuatro perspectivas para medir y comunicar la estrategia (Kaplan y Norton, 1992)', no: 'Su foco es la medición; no guía el diagnóstico ni la generación de estrategias' },
  { a: 'Mintzberg, Ahlstrand y Lampel', ap: 'Diez escuelas de pensamiento estratégico (Mintzberg et al., 2005)', no: 'Es descriptivo y no ofrece matrices para aplicar a un caso' },
  { a: 'Hill, Jones y Schilling', ap: 'Proceso de administración estratégica en etapas (Hill et al., 2015)', no: 'Proceso cercano al de David; la guía solicita las matrices propias de David (EFE, EFI, MPC, PEYEA, BCG)' },
  { a: 'Ansoff', ap: 'Escala de turbulencia del entorno de cinco niveles (Ansoff et al., 2019)', no: 'Mide el entorno, pero no es un proceso completo' },
]

// Tabla 2.14. Relación entre capítulos y etapas del modelo de David
export const CAP_DAVID = [
  { cap: 'I. Contextualización', to: 'cap1', et: 'Preparación del proceso', ins: 'Supuesto, metodología, alcance y cronograma' },
  { cap: 'II. La organización', to: 'cap2', et: 'Visión y misión; punto de partida', ins: 'Historia, descripción, filosofía, organigrama y marco teórico' },
  { cap: 'III. Análisis del medio ambiente interno y externo', to: 'cap3', et: 'Formulación, etapa 1 (insumos): auditorías externa e interna', ins: 'EFE, EFI, MPC, FODA (diagnóstico), PESTEL, turbulencia, cadena de valor, riesgos' },
  { cap: 'IV. Diseño de estrategias', to: 'cap4', et: 'Formulación, etapas 2 y 3 (ajuste y decisión)', ins: 'Estrategias FO, FA, DO y DA, PEYEA, BCG, sostenibilidad y jerarquización (MPEC, si procede)' },
  { cap: 'V. Construcción de escenarios', to: 'cap5', et: 'Objetivos a largo plazo y objetivos anuales; inicio de la implementación', ins: 'Premisas, hipótesis estratégica, objetivos, KPI y escenarios real, óptimo y pésimo' },
  { cap: 'VI. Implementación y evaluación', to: 'cap6', et: 'Implementación y evaluación', ins: 'Políticas, recursos, responsables, tablero de control y acciones correctivas' },
]
