/*
 * Chapter registry: the order here is the order of the "stops" on the truck route.
 * Each chapter folder exports `meta` and a default React component.
 * meta = { id, stop, roman?, short, title, creative, kicker?, tagline?, sections: [{id, title}], notes: { default, [sectionId]: string } }
 */
import Portada, { meta as portada } from './portada/index.jsx'
import Intro, { meta as intro } from './intro/index.jsx'
import Cap1, { meta as cap1 } from './cap1/index.jsx'
import Cap2, { meta as cap2 } from './cap2/index.jsx'
import Cap3, { meta as cap3 } from './cap3/index.jsx'
import Cap4, { meta as cap4 } from './cap4/index.jsx'
import Cap5, { meta as cap5 } from './cap5/index.jsx'
import Cap6, { meta as cap6 } from './cap6/index.jsx'
import Conclusiones, { meta as conclusiones } from './conclusiones/index.jsx'
import Anexos, { meta as anexos } from './anexos/index.jsx'

export const CHAPTERS = [
  { meta: portada, Component: Portada },
  { meta: intro, Component: Intro },
  { meta: cap1, Component: Cap1 },
  { meta: cap2, Component: Cap2 },
  { meta: cap3, Component: Cap3 },
  { meta: cap4, Component: Cap4 },
  { meta: cap5, Component: Cap5 },
  { meta: cap6, Component: Cap6 },
  { meta: conclusiones, Component: Conclusiones },
  { meta: anexos, Component: Anexos },
]
