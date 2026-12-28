import { nav, pieces, site } from '../lib/content'

export default function sitemap() {
  return [...nav, ...pieces].map((n) => ({ url: `${site.url}${n.href === '/' ? '' : n.href}` }))
}
