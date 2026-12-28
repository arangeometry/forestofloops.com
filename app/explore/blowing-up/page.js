import BlowupPlay from '../../../components/BlowupPlay'
import { PieceHead, Next } from '../../../components/Piece'

export const metadata = {
  title: 'Blowing up a point',
  description: 'An interactive picture of how blowing up resolves the crossing of a nodal cubic curve.',
  alternates: { canonical: '/explore/blowing-up' },
}

export default function Page() {
  return (
    <div className="frame">
      <PieceHead title="Blowing up a point">
        The curve <span className="nb"><i>y</i>² = <i>x</i>²(<i>x</i> + 1)</span> passes through the origin twice, in two
        different directions. Blowing up the origin records the direction as a height, so the two passes come apart.
      </PieceHead>
      <BlowupPlay />
      <p className="after">
        The shadow on the plane never changes, because blowing up only alters the picture at the origin. My{' '}
        <a href="/resources">master’s thesis</a> takes this idea from curves like this one to general schemes.
      </p>
      <Next from="/explore/blowing-up" />
    </div>
  )
}
