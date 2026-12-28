import Symmetry, { EulerClass } from '../../../components/Symmetry'
import { PieceHead, Next } from '../../../components/Piece'

export const metadata = {
  title: 'A sphere with a symmetry',
  description: 'Animations of the group with two elements acting on spheres, their fixed points, and the Euler class of the sign representation.',
  alternates: { canonical: '/explore/symmetry' },
}

export default function Page() {
  return (
    <div className="frame">
      <PieceHead title="A sphere with a symmetry">
        C<sub>2</sub> is the group with two elements: do nothing, or flip. The same sphere can carry that flip in different
        ways, and equivariant homotopy theory treats each one as a different sphere.
      </PieceHead>
      <Symmetry />
      <p className="after">
        Each crimson dot trades places with a grey one. Do the flip twice and everything is back where it began. What stays
        still is marked in blue.
      </p>
      <section className="second">
        <h2>Two points that can’t meet</h2>
        <p className="lede">
          Flip a circle left to right and two points stay fixed, marked in blue. Including those two points into the circle is a map called{' '}
          <b><i>a</i></b>, the Euler class of the sign representation.
        </p>
        <EulerClass />
        <p className="after">
          So <b><i>a</i></b> is nothing at all until you remember the symmetry. Its powers are where{' '}
          <a href="/research">our preprint</a> begins.
        </p>
      </section>
      <Next from="/explore/symmetry" />
    </div>
  )
}
