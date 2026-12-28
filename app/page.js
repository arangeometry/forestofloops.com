import HeroForest from '../components/HeroForest'
import Stems from '../components/Stems'
import Plant from '../components/Plant'
import { Button, Card, Rows, Section, Strip } from '../components/Kit'
import { BundleArt, MeasureArt, SequenceArt } from '../components/Art'
import { SmallForest } from '../components/Forest'
import { Brief, Coauthors, PaperTitle } from '../components/Paper'
import { teaching } from '../lib/content'
import { drive, lectures } from '../lib/notes'
import { page } from '../lib/seo'

export const metadata = page('/')
const art = { bundle: <BundleArt />, sequence: <SequenceArt />, measure: <MeasureArt /> }

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-text">
          <h1>Arannya <span>Bhattacherjee</span></h1>
          <p className="lede">
            I’m a second-year PhD student at NMSU, Department of Mathematics. This world is full of amazing symmetries, and
            I’m trying to understand some of them.
          </p>
          <p className="actions">
            <Button href="/research">Read the preprint</Button>
            <Button href="/resources" ghost>Browse my notes</Button>
          </p>
        </div>
        <HeroForest />
      </section>

      <section className="statement">
        <p>
          My research interests are Chromatic Homotopy Theory and Equivariant Homotopy Theory,{' '}
          <span>
            and in a broader sense I like questions arising from a geometrical background which are stated in homotopical
            worlds.
          </span>
        </p>
      </section>

      <Section n="01" label="Research" title={<>Publications <span>&amp; preprints</span></>}>
        <article className="feature">
          <div className="art"><SmallForest /></div>
          <div className="feature-body">
            <p className="mono"><span>Preprint, 2026</span><span>arXiv:2611.16462</span></p>
            <h3><a href="https://arxiv.org/abs/2611.16462"><PaperTitle /></a></h3>
            <p className="who"><Coauthors /></p>
            <p><Brief /></p>
            <p className="actions"><Button href="/research">Read more</Button><Button href="https://arxiv.org/pdf/2611.16462" ghost>PDF</Button></p>
          </div>
        </article>
      </Section>

      <Section n="02" label="Resources" title={<>Lecture notes <span>from the courses I have taken.</span></>} action={<Button href="/resources" ghost>All resources</Button>}>
        <ul className="cards">
          {lectures.map((l) => <Card key={l.id} href={drive(l.id)} art={art[l.art]} kind={l.kind} title={l.title} body={l.short || l.body} foot={l.pages} />)}
        </ul>
      </Section>

      <Section n="03" dark label="Stable stems" title={<>Basic invariants in topology, <span>famously hard to compute.</span></>}
        lede={<p>These are the sizes of the first fifteen stable homotopy groups of spheres. The peaks arrive every fourth step.</p>}
        action={<Button href="/explore/stems" ghost>See why</Button>}>
        <Stems />
      </Section>

      <Section n="04" label="Teaching" title={<>Teaching <span>at NMSU</span></>} action={<Button href="/teaching" ghost>All terms</Button>}>
        <Rows items={[...teaching].reverse().slice(0, 2).map((t) => ({ title: t.term, body: <ul className="lines">{t.items.map((i) => <li key={i}>{i}</li>)}</ul> }))} />
      </Section>

      <Section n="05" label="Explore" title="Plant a loop."
        lede={<p>Click any tile to add a loop to its tree. The fundamental group of the forest is worked out as you go.</p>}
        action={<Button href="/explore">See all the pictures</Button>}>
        <Plant />
      </Section>
    </>
  )
}
