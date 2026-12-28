import Link from 'next/link'
import { PageHead } from './Kit'
import { pieces } from '../lib/content'

export function PieceHead({ title, children }) {
  return (
    <PageHead back title={title} lede={children} />
  )
}

export function Next({ from }) {
  const next = pieces[(pieces.findIndex((p) => p.href === from) + 1) % pieces.length]
  return <p className="next">Next: <Link href={next.href}>{next.title}</Link></p>
}
