import { site } from '../lib/content'
import { paths } from '../lib/seo'

export default function sitemap() {
  return paths.map((p) => ({ url: `${site.url}${p === '/' ? '' : p}`, lastModified: '2026-12-29' }))
}
