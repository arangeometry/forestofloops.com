import Stems from '../../../components/Stems'
import { PieceHead, Next } from '../../../components/Piece'

export const metadata = {
  title: 'The stable stems',
  description: 'The sizes of the first fifteen stable homotopy groups of spheres, and the pattern hidden in every fourth one.',
  alternates: { canonical: '/explore/stems' },
}

export default function Page() {
  return (
    <div className="dark">
      <div className="frame">
        <PieceHead title="The stable stems">
          These groups count the ways to wrap one sphere around another once the dimensions are large. The sizes look
          erratic, but the peaks arrive every fourth step. That regularity is the first chromatic layer showing through.
        </PieceHead>
        <Stems />
        <p className="after">
          Give the spheres a symmetry of order two and the same question becomes richer. That version is the subject of{' '}
          <a href="/research">my research</a>.
        </p>
        <Next from="/explore/stems" />
      </div>
    </div>
  )
}
