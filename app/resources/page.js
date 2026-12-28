import Banner from '../../components/Banner'

export const metadata = {
  title: 'Resources',
  description: 'Lecture notes, master’s thesis, short notes and current reading in topology, homological algebra and measure theory.',
  alternates: { canonical: '/resources' },
}

const drive = (id) => `https://drive.google.com/file/d/${id}/view`
const CPn = () => <span className="nb">ℂP<sup><i>n</i></sup></span>
const RPn = () => <span className="nb">ℝP<sup><i>n</i></sup></span>

function Entry({ id, title, meta, children }) {
  return (
    <article className="entry">
      <h3><a href={drive(id)}>{title}</a></h3>
      {meta && <p className="meta">{meta}</p>}
      {children}
    </article>
  )
}

export default function Resources() {
  return (
    <>
      <Banner title="Resources" />
      <div className="page">
        <p>
          Notes I’ve written or typeset from courses and projects, and also my current readings. Each title opens the PDF
          in Google Drive.
        </p>

        <h2>Lecture notes</h2>
        <p>
          These are some of the lecture notes from the courses I have taken. The notes attached here are mostly a TeX
          version of my handwritten notes, although I added some proofs and insights from different references. I have used
          AI to make these notes look more interesting, intuitive and nearly free of typos and other non-mathematical
          mistakes.
        </p>
        <Entry id="1mkiGi0YhDwbxwha3lWEs_OZau_AnO-QL" title="Topics in Topology" meta="Lectures 1–27, November 2026 · 137 pages">
          <p>
            In this course we have covered the following topics (not necessarily in order): vector and principal bundles,
            classifying spaces, fibrations and cofibrations, the bar construction, spectra and stable homotopy theory, Thom
            spectra and cobordism, topological and algebraic K-theory, ring spectra and orientations, and Steenrod squares.
          </p>
        </Entry>
        <Entry id="1713OpKJvD_GWte7cIKrdw4hU_qv0X9av" title="Modules and Homological Algebra" meta="Graduate course, Fall 2026 · 82 pages">
          <p>A standard homological algebra course with some insights into advanced module theory.</p>
        </Entry>
        <Entry id="1huSLg0F4wuhkMCth9lO9UXHE1xCCVszv" title="Measure Theory and Integration" meta="Lectures 1–24 · 120 pages">
          <p>
            In this course we have covered Riemann to Lebesgue: σ-algebras and Borel sets, outer measures and
            Carathéodory’s extension theorem, Lebesgue–Stieltjes measures and integration, with completed proofs and recap
            problems. At the end, there is a brief exposition on probability theory.
          </p>
        </Entry>

        <h2>Master’s thesis</h2>
        <Entry id="1tsQ6qRHcobIorDFvfkiKleDhfSzP0UNC" title="A Study on Generalized Notion of Blowing-up" meta="M.Sc. thesis, IISER Thiruvananthapuram, May 2023 · supervised by Dr Sarbeswar Pal">
          <p>
            A report on studying affine and projective schemes, sheaves of modules and linear systems, leading to relative
            Proj and the blowing-up of a coherent sheaf of ideals, with worked examples.
          </p>
        </Entry>

        <h2>Short notes and projects</h2>
        <Entry id="1TybtnIBBQE5LiUcr3rHsv9Zn8wlX8fWP" title={<>Poincaré Duality and the Ring Structure of <CPn /></>}>
          <p>
            Here I computed <span className="nb">H*(<CPn />; ℤ) ≅ ℤ[<i>x</i>]/(<i>x</i><sup><i>n</i>+1</sup>)</span> from
            Poincaré duality and the cap product alone, without the intersection form. This is a short project report for the
            course Topology II, Spring 2026, instructed by Dr Prasit Bhattacharya.
          </p>
        </Entry>
        <Entry id="1gDrpcX1TgBuKiqzaHYq9hvc3vic_9p38" title={<>Computation of the Cohomology Ring of <RPn /></>}>
          <p>
            A note on computing the cohomology ring of real projective space of finite dimension. This was a short project
            report as part of the course Algebraic Topology at IISER Thiruvananthapuram, May 2023 · supervised by Dr Viji Z.
            Thomas
          </p>
        </Entry>
        <Entry id="1ZvvxK0WVaR3Q_ZEpwemigV5jRJa2Y7wt" title="Haar Measure on Locally Compact Groups" meta="Course project, Measure Theory and Integration · Instructor: Dr. Boyu Li">
          <p>It covers the existence and uniqueness of Haar measure (the Haar–Weil theorem), following Gleason’s notes.</p>
        </Entry>

        <h2>Currently reading</h2>
        <ul className="bullets">
          <li>John Milnor and James Stasheff, <i>Characteristic Classes</i></li>
          <li>
            Douglas Ravenel,{' '}
            <a href="https://www.sas.rochester.edu/mth/sites/doug-ravenel/nilp.html"><i>Nilpotence and Periodicity in Stable Homotopy Theory</i></a>{' '}
            (free online from the author)
          </li>
          <li>Formal group laws</li>
        </ul>

        <h2>Student Seminars</h2>
        <ul className="bullets">
          <li>Co-organizer of the Graduate Homotopy Theory Seminar, NMSU</li>
          <li>
            Introduction to Algebraic Geometry, From Varieties to Schemes
            <br />
            Presidency University, Kolkata, June–August 2024
          </li>
        </ul>
      </div>
    </>
  )
}
