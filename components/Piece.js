import Link from 'next/link'
import { pieces } from '../lib/content'

export function PieceHead({ title, children }) {
  return (
    <section className="piece-head">
      <Link href="/explore" className="back">Explore</Link>
      <h1>{title}</h1>
      <p className="lede">{children}</p>
    </section>
  )
}

export function Next({ from }) {
  const next = pieces[(pieces.findIndex((p) => p.href === from) + 1) % pieces.length]
  return <p className="next">Next: <Link href={next.href}>{next.title}</Link></p>
}
