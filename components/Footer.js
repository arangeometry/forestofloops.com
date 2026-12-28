import Link from 'next/link'
import { nav, site } from '../lib/content'
import { Wordmark } from './Art'
import { Arrow, Button } from './Kit'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="foot-grid">
        <div>
          <p className="foot-line">Questions about homotopy theory, or anything here?</p>
          <Button href={`mailto:${site.email}`}>{site.email}</Button>
        </div>
        <div>
          <p className="mono">Pages</p>
          <ul>{nav.map((n) => <li key={n.href}><Link href={n.href}>{n.label}</Link></li>)}</ul>
        </div>
        <div>
          <p className="mono">Elsewhere</p>
          <ul>
            <li><a href="https://arxiv.org/abs/2611.16462">arXiv<Arrow /></a></li>
            <li><a href={site.linkedin}>LinkedIn<Arrow /></a></li>
            <li><a href={site.github}>GitHub<Arrow /></a></li>
          </ul>
        </div>
      </div>
      <Wordmark />
      <ul className="strip foot-strip">
        <li><span>© 2026 {site.author}</span></li>
        <li><span>New Mexico State University</span></li>
        <li><a href="#top">Back to top</a></li>
      </ul>
    </footer>
  )
}
