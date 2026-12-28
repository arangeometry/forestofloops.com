import Plant from '../../../components/Plant'
import { PieceHead, Next } from '../../../components/Piece'

export const metadata = {
  title: 'Plant a loop',
  description: 'Grow a forest of loops, read off its fundamental group, and give it a C₂ symmetry.',
  alternates: { canonical: '/explore/forest' },
}

export default function Page() {
  return (
    <div className="frame">
      <PieceHead title="Plant a loop">
        Click any tile to add a loop to its tree. The fundamental group of the forest is worked out as you go.
      </PieceHead>
      <Plant />
      <Next from="/explore/forest" />
    </div>
  )
}
