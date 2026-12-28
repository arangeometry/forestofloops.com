import Link from 'next/link'
import { HeroForest, SmallForest } from '../../components/Forest'
import { SmallStems } from '../../components/Stems'
import Blowup from '../../components/Blowup'
import { SmallSymmetry } from '../../components/Symmetry'
import { SmallHopf } from '../../components/Hopf'
import SmallPrism from '../../components/SmallPrism'
import Stack from '../../components/Stack'
import { pieces, questions } from '../../lib/content'

export const metadata = {
  title: 'Explore',
  description: 'Interactive pictures from topology and geometry: chromatic layers, C₂ symmetry, the Hopf map, the stable stems and more.',
  alternates: { canonical: '/explore' },
}

const art = {
  chromatic: <SmallPrism />, symmetry: <SmallSymmetry />, hopf: <SmallHopf />,
  forest: <SmallForest />, stems: <SmallStems />, blowup: <Blowup /> }

export default function Explore() {
  return (
    <div className="frame">
      <section className="hero">
        <div>
          <h1>Mathematics <span>you can poke at.</span></h1>
          <p className="lede">Small moving pictures from chromatic and equivariant homotopy theory, and the subjects around them. None needs any background.</p>
          <p className="actions"><Link className="btn" href="/explore/chromatic">Start with the prism</Link></p>
        </div>
        <HeroForest />
      </section>

      <section className="block">
        <h2>Pick one.</h2>
        <ul className="cards">
          {pieces.map((p) => (
            <li key={p.href}>
              <Link href={p.href}>
                <div className={`card-art art-${p.art}`}>{art[p.art]}</div>
                <h3>{p.title}</h3>
                <p>{p.body}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="block">
        <h2>Four layers. <span>Each one stands on the last.</span></h2>
        <Stack />
      </section>

      <section className="block">
        <h2>Good questions, short answers.</h2>
        <div className="faq">
          {questions.map((x, i) => (
            <details key={x.q} open={i === 0}>
              <summary>{x.q}</summary>
              <p>{x.a}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  )
}
