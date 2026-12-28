import Hopf, { DoubleCover } from '../../../components/Hopf'
import { PieceHead, Next } from '../../../components/Piece'

export const metadata = {
  title: 'The Hopf map',
  description: 'An animation of the Hopf fibration and of its C₂-fixed points, where it becomes multiplication by two.',
  alternates: { canonical: '/explore/hopf' },
}

export default function Page() {
  return (
    <div className="frame">
      <PieceHead title="The Hopf map">
        The three-dimensional sphere is made of circles, one for each point of an ordinary sphere. Sending each circle to its
        point is the Hopf map, and it gives the first interesting stable stem.
      </PieceHead>
      <Hopf />
      <section className="second">
        <h2>Its fixed points are a 2</h2>
        <p className="lede">
          The Hopf map is built from complex numbers, so C<sub>2</sub> acts on it by complex conjugation. Keep only the real
          points and both spheres shrink to circles.
        </p>
        <DoubleCover />
        <p className="after">
          Opposite points upstairs land on the same point downstairs, so one lap becomes two. One equivariant map holds both
          stories: the Hopf map if you forget the symmetry, and multiplication by 2 (up to sign) if you look only at what the
          symmetry fixes.
        </p>
      </section>
      <Next from="/explore/hopf" />
    </div>
  )
}
