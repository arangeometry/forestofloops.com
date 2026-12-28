import HeroForest from '../../components/HeroForest'
import { SmallForest } from '../../components/Forest'
import { SmallStems } from '../../components/Stems'
import { SmallSymmetry } from '../../components/Symmetry'
import { SmallHopf } from '../../components/Hopf'
import SmallPrism from '../../components/SmallPrism'
import Blowup from '../../components/Blowup'
import Stack from '../../components/Stack'
import { Button, Card, Section } from '../../components/Kit'
import { pieces, questions } from '../../lib/content'
import { crumbs, faqLd, JsonLd, page } from '../../lib/seo'

export const metadata = page('/explore')

const art = {
  chromatic: <SmallPrism />, symmetry: <SmallSymmetry />, hopf: <SmallHopf />,
  forest: <SmallForest />, stems: <SmallStems />, blowup: <Blowup />,
}

export default function Explore() {
  return (
    <>
      <JsonLd data={crumbs('/explore')} />
      <JsonLd data={faqLd} />
      <section className="hero">
        <div className="hero-text">
          <h1>Mathematics <span>you can poke at.</span></h1>
          <p className="lede">
            Moving pictures from chromatic and equivariant homotopy theory, and the subjects around them. Drag the 3D ones to
            turn them.
          </p>
          <p className="actions"><Button href="/explore/chromatic">Start with the prism</Button></p>
        </div>
        <HeroForest />
      </section>

      <Section n="01" label="Pictures" title={<>Six pictures. <span>Pick one.</span></>}>
        <ul className="cards">
          {pieces.map((p) => (
            <Card key={p.href} href={p.href} art={art[p.art]} dark={p.art === 'chromatic' || p.art === 'stems'} title={p.title} body={p.body} foot={p.tag} />
          ))}
        </ul>
      </Section>

      <Section n="02" label="Layers" title={<>Four layers. <span>Each one stands on the last.</span></>}>
        <Stack />
      </Section>

      <Section n="03" label="Questions" title="Good questions, short answers.">
        <div className="faq">
          {questions.map((x, i) => (
            <details key={x.q} open={i === 0}><summary>{x.q}</summary><p>{x.a}</p></details>
          ))}
        </div>
      </Section>
    </>
  )
}
