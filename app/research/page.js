import { Button, PageHead, Section } from '../../components/Kit'
import { Brief, C2, Coauthors, HF2, PaperTitle } from '../../components/Paper'
import { SmallForest } from '../../components/Forest'
import { crumbs, JsonLd, page, paperLd } from '../../lib/seo'

export const metadata = page('/research')

export default function Research() {
  return (
    <>
      <JsonLd data={crumbs('/research')} />
      <JsonLd data={paperLd} />
      <PageHead title="Research" strip={[['Chromatic', 'Homotopy theory'], ['Equivariant', 'Homotopy theory'], ['Latest preprint', 'November 2026']]} />

      <Section n="01" label="Publications & Preprints" title={<PaperTitle />} lede={<p><Coauthors /></p>}
        action={<><Button href="https://arxiv.org/abs/2611.16462">arXiv:2611.16462</Button><Button href="https://arxiv.org/pdf/2611.16462" ghost>PDF</Button></>} />

      <section className="statement ruled">
        <h2 className="mono">In brief</h2>
        <p><Brief /></p>
      </section>

      <Section n="02" label="Details" title="Summary">
        <article className="feature">
          <div className="art"><SmallForest /></div>
          <div className="feature-body long">
            <p>
              Write <b><i>a</i></b> for the stabilized Euler class of the sign representation of <C2 />. We show that the
              Behrens–Shah periodic <i>u</i>-self-equivalences of the cofibers{' '}
              <span className="nb"><i>C</i>(<b><i>a</i></b><sup><i>i</i></sup>)</span>, which come from Adams’ computation of
              James periodicity, determine the <HF2 />-Hurewicz image of the <C2 />-equivariant sphere spectrum.
            </p>
            <p>
              This gives a new proof of a theorem of{' '}
              <a href="https://arxiv.org/abs/2605.26334">Guo, Li, Lu, Ma, Wu, Xu, Yang and Zhang</a>. The same
              self-equivalences also produce new infinite families in the <C2 />-equivariant stable stems with trivial{' '}
              <HF2 />-Hurewicz image.
            </p>
            <p className="actions"><Button href="/explore/symmetry" ghost>See the symmetry move</Button></p>
          </div>
        </article>
      </Section>
    </>
  )
}
