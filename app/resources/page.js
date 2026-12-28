import { Button, Card, PageHead, Rows, Section } from '../../components/Kit'
import { BundleArt, Icon, MeasureArt, SequenceArt } from '../../components/Art'
import Blowup from '../../components/Blowup'
import { drive, lectures } from '../../lib/notes'
import { crumbs, JsonLd, page, resourcesLd } from '../../lib/seo'

export const metadata = page('/resources')

const art = { bundle: <BundleArt />, sequence: <SequenceArt />, measure: <MeasureArt /> }
const CPn = () => <span className="nb">ℂP<sup><i>n</i></sup></span>
const RPn = () => <span className="nb">ℝP<sup><i>n</i></sup></span>
const thesis = drive('1tsQ6qRHcobIorDFvfkiKleDhfSzP0UNC')

export default function Resources() {
  return (
    <>
      <JsonLd data={crumbs('/resources')} />
      <JsonLd data={resourcesLd} />
      <PageHead title="Resources"
        lede="Notes I’ve written or typeset from courses and projects, and also my current readings. Each title opens the PDF in Google Drive."
        jump={[['#lecture-notes', 'Lecture notes'], ['#thesis', 'Master’s thesis'], ['#short-notes', 'Short notes and projects'], ['#reading', 'Currently reading'], ['#seminars', 'Student Seminars']]} />

      <Section n="01" id="lecture-notes" label="Courses" title="Lecture notes"
        lede={
          <p>
            These are some of the lecture notes from the courses I have taken. The notes attached here are mostly a TeX version
            of my handwritten notes, although I added some proofs and insights from different references. I have used AI to make
            these notes look more interesting, intuitive and nearly free of typos and other non-mathematical mistakes.
          </p>
        }>
        <ul className="cards">
          {lectures.map((l) => <Card key={l.id} href={drive(l.id)} art={art[l.art]} kind={l.kind} title={l.title} body={l.body} foot={l.pages} />)}
        </ul>
      </Section>

      <Section n="02" id="thesis" label="M.Sc., May 2023" title="Master’s thesis">
        <article className="feature">
          <div className="art"><Blowup /></div>
          <div className="feature-body">
            <p className="mono"><span>M.Sc. thesis</span><span>May 2023</span></p>
            <h3><a href={thesis}>A Study on Generalized Notion of Blowing-up</a></h3>
            <p className="who">IISER Thiruvananthapuram, supervised by Dr Sarbeswar Pal</p>
            <p>
              A report on studying affine and projective schemes, sheaves of modules and linear systems, leading to relative
              Proj and the blowing-up of a coherent sheaf of ideals, with worked examples.
            </p>
            <p className="actions"><Button href={thesis}>Open the thesis</Button><Button href="/explore/blowing-up" ghost>See a blow-up</Button></p>
          </div>
        </article>
      </Section>

      <Section n="03" id="short-notes" label="Projects" title={<>Short notes <span>and projects</span></>}>
        <Rows items={[
          {
            href: drive('1TybtnIBBQE5LiUcr3rHsv9Zn8wlX8fWP'), icon: <Icon rings={4} accent />,
            title: <>Poincaré Duality and the Ring Structure of <CPn /></>,
            body: (
              <p>
                Here I computed <span className="nb">H*(<CPn />; ℤ) ≅ ℤ[<i>x</i>]/(<i>x</i><sup><i>n</i>+1</sup>)</span> from
                Poincaré duality and the cap product alone, without the intersection form. This is a short project report for
                the course Topology II, Spring 2026, instructed by Dr Prasit Bhattacharya.
              </p>
            ),
          },
          {
            href: drive('1gDrpcX1TgBuKiqzaHYq9hvc3vic_9p38'), icon: <Icon rings={3} />,
            title: <>Computation of the Cohomology Ring of <RPn /></>,
            body: (
              <p>
                A note on computing the cohomology ring of real projective space of finite dimension. This was a short project
                report as part of the course Algebraic Topology at IISER Thiruvananthapuram, May 2023, supervised by Dr Viji Z.
                Thomas.
              </p>
            ),
          },
          {
            href: drive('1ZvvxK0WVaR3Q_ZEpwemigV5jRJa2Y7wt'), icon: <Icon rings={1} />,
            title: 'Haar Measure on Locally Compact Groups',
            body: (
              <p>
                Course project, Measure Theory and Integration, Instructor: Dr. Boyu Li. It covers the existence and uniqueness
                of Haar measure (the Haar–Weil theorem), following Gleason’s notes.
              </p>
            ),
          },
        ]} />
      </Section>

      <Section n="04" id="reading" label="Books" title="Currently reading">
        <Rows items={[
          { title: <i>Characteristic Classes</i>, body: <p>John Milnor and James Stasheff</p> },
          {
            href: 'https://www.sas.rochester.edu/mth/sites/doug-ravenel/nilp.html',
            title: <i>Nilpotence and Periodicity in Stable Homotopy Theory</i>,
            body: <p>Douglas Ravenel (free online from the author)</p>,
          },
          { title: 'Formal group laws', body: null },
        ]} />
      </Section>

      <Section n="05" id="seminars" label="Talks" title="Student Seminars">
        <Rows items={[
          { title: 'Graduate Homotopy Theory Seminar', body: <p>Co-organizer, NMSU</p> },
          { title: 'Introduction to Algebraic Geometry, From Varieties to Schemes', body: <p>Presidency University, Kolkata, June–August 2024</p> },
        ]} />
      </Section>
    </>
  )
}
