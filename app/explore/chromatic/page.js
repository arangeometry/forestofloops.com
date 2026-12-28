import Chromatic from '../../../components/Chromatic'
import { PieceHead, Next } from '../../../components/Piece'
import { crumbs, JsonLd, page } from '../../../lib/seo'

export const metadata = page('/explore/chromatic')

export default function Page() {
  return (
    <div className="piece dark">
      <JsonLd data={crumbs('/explore/chromatic')} />
      <div>
        <PieceHead title="Homotopy through a prism">
          A prism sorts light by wavelength. Chromatic homotopy theory sorts stable homotopy by height, and each height has
          its own wavelength.
        </PieceHead>
        <Chromatic />
        <div className="after">
          <p>
            Fix a prime <i>p</i>. At height <i>n</i> the rhythm comes from an element called <i>v<sub>n</sub></i>, which has
            degree 2(<i>p<sup>n</sup></i> − 1). Those degrees grow quickly, so higher layers beat more slowly and are harder to hear.
          </p>
          <p>
            The beats here mark the degrees of the powers of <i>v<sub>n</sub></i>. Actual families of homotopy classes usually
            repeat only after some larger power of it, so their periods are multiples of the spacing you see. Height 0 is
            rational homotopy, which has no rhythm of this kind and is left out.
          </p>
        </div>
        <Next from="/explore/chromatic" />
      </div>
    </div>
  )
}
