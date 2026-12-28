import Banner from '../components/Banner'
import { site } from '../lib/content'

export const metadata = { alternates: { canonical: '/' } }

export default function Home() {
  return (
    <>
      <Banner tall title={site.author} />
      <div className="page intro">
        <p>
          I’m a second-year PhD student at NMSU, Department of Mathematics. This world is full of amazing symmetries,
          and I’m trying to understand some of them. My research interests are Chromatic Homotopy Theory and Equivariant
          Homotopy Theory, and in a broader sense I like questions arising from a geometrical background which are stated
          in homotopical worlds.
        </p>
      </div>
    </>
  )
}
