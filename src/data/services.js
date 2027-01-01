import { apps } from './apps'
import { designs } from './designs'
import { ofType } from './projects'

/**
 * services.js — the six kinds of work, shown in the panel under the hero.
 * `to` is the section it opens. Counts follow the data; `atLeast` states a total that
 * includes work not shown on the site, and is replaced once more than that is listed.
 */
const services = [
  { id: 'websites', to: 'websites', listed: ofType('website').length, atLeast: 20, more: true },
  { id: 'ui', to: 'ui', listed: designs.length },
  { id: 'salla', to: 'stores', listed: ofType('salla').length },
  { id: 'wordpress', to: 'stores', listed: ofType('wordpress').length },
  { id: 'apps', to: 'apps', listed: apps.length },
  { id: 'seo', to: 'seo', listed: ofType('seo').length },
]

export default services.map(({ id, to, listed, atLeast = 0, more = false }) => ({
  id,
  to,
  count: Math.max(listed, atLeast),
  more: more && listed <= atLeast, // "20+"
}))
