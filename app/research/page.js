import Banner from '../../components/Banner'

export const metadata = {
  title: 'Research',
  description: 'Publications and preprints by Arannya Bhattacherjee, including new C₂-equivariant infinite families and the HF₂-Hurewicz image.',
  alternates: { canonical: '/research' },
}

const HF2 = () => <span className="nb">H𝔽<sub>2</sub></span>
const C2 = () => <span className="nb">C<sub>2</sub></span>

export default function Research() {
  return (
    <>
      <Banner title="Research" />
      <div className="page">
        <h2>Publications &amp; Preprints</h2>
        <article className="entry">
          <h3>
            <a href="https://arxiv.org/abs/2611.16462">New <C2 />-equivariant infinite families and the <HF2 />-Hurewicz image</a>
          </h3>
          <p className="meta">
            With Mason Adams, <a href="https://sites.google.com/view/prasit0605/">Prasit Bhattacharya</a> and{' '}
            <a href="https://sites.google.com/view/alex-waugh">Alex Waugh</a>
          </p>
          <p className="meta">
            Preprint, 2026 · <a href="https://arxiv.org/abs/2611.16462">arXiv:2611.16462</a> ·{' '}
            <a href="https://arxiv.org/pdf/2611.16462">PDF</a>
          </p>
          <p>
            <b>In brief.</b> The stable homotopy groups of spheres are basic invariants in topology and are famously hard
            to compute. We study their version with a symmetry of order two, work out exactly what part of them is visible
            to mod 2 homology, and find new infinite families that are invisible to it.
          </p>
          <p>
            <b>Summary.</b> Write <b><i>a</i></b> for the stabilized Euler class of the sign representation of <C2 />. We
            show that the Behrens–Shah periodic <i>u</i>-self-equivalences of the cofibers{' '}
            <span className="nb"><i>C</i>(<b><i>a</i></b><sup><i>i</i></sup>)</span>, which come from Adams’ computation of
            James periodicity, determine the <HF2 />-Hurewicz image of the <C2 />-equivariant sphere spectrum. This gives a
            new proof of a theorem of{' '}
            <a href="https://arxiv.org/abs/2605.26334">Guo, Li, Lu, Ma, Wu, Xu, Yang and Zhang</a>. The same
            self-equivalences also produce new infinite families in the <C2 />-equivariant stable stems with trivial{' '}
            <HF2 />-Hurewicz image.
          </p>
        </article>
      </div>
    </>
  )
}
