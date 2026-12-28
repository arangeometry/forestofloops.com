import { site } from '../lib/content'

export default function Footer() {
  return (
    <footer className="site-footer">
      <p>{site.author}</p>
      <ul>
        <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
        <li><a href={site.linkedin}>LinkedIn</a></li>
        <li><a href={site.github}>GitHub</a></li>
      </ul>
    </footer>
  )
}
