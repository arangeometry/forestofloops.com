import Plant from '../../../components/Plant'
import { PieceHead, Next } from '../../../components/Piece'
import { crumbs, JsonLd, page } from '../../../lib/seo'

export const metadata = page('/explore/forest')

export default function Page() {
  return (
    <div className="piece">
      <JsonLd data={crumbs('/explore/forest')} />
      <PieceHead title="Plant a loop">
        Click any tile to add a loop to its tree. The fundamental group of the forest is worked out as you go.
      </PieceHead>
      <Plant />
      <Next from="/explore/forest" />
    </div>
  )
}
