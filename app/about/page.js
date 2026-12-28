import Link from 'next/link'
import { Button, PageHead, Rows, Section } from '../../components/Kit'
import { PaperTitle } from '../../components/Paper'
import { site } from '../../lib/content'
import { crumbs, JsonLd, page, profileLd } from '../../lib/seo'

export const metadata = page('/about')

const facts = [
  ['Name', 'Arannya Bhattacherjee'],
  ['Role', 'Second-year PhD student in mathematics'],
  ['University', 'New Mexico State University (NMSU), Las Cruces'],
  ['Advisor', <a key="a" href="https://sites.google.com/view/prasit0605/">Prasit Bhattacharya</a>],
  ['Research', 'Chromatic homotopy theory and equivariant homotopy theory'],
  ['Latest preprint', <a key="p" href="https://arxiv.org/abs/2611.16462">arXiv:2611.16462</a>],
  ['Email', <a key="e" href={`mailto:${site.email}`}>{site.email}</a>],
  ['Profiles', <span key="l"><a href={site.linkedin}>LinkedIn</a>, <a href={site.github}>GitHub</a>, <a href={site.googleSite}>Google Site</a></span>],
]

const list = (items) => <ul className="lines">{items.map((i) => <li key={i}>{i}</li>)}</ul>

export default function About() {
  return (
    <>
      <JsonLd data={crumbs('/about')} />
      <JsonLd data={profileLd} />
      <PageHead title={<>About <span>Arannya Bhattacherjee</span></>}
        lede="Arannya Bhattacherjee is a second-year PhD student in mathematics at New Mexico State University, working on chromatic and equivariant homotopy theory with Prasit Bhattacharya." />

      <Section n="01" label="At a glance" title="Quick facts">
        <dl className="facts">{facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
      </Section>

      <Section n="02" label="Degrees" title="Education">
        <Rows items={[
          { title: 'Ph.D. in Mathematics', body: <p>New Mexico State University, Las Cruces, USA. 2025 to present. Advisor: Dr. Prasit Bhattacharya.</p> },
          { title: 'M.Sc. in Mathematics', body: <p>Indian Institute of Science Education and Research (IISER) Thiruvananthapuram, India. 2021 to 2023. Thesis advisor: Dr. Sarbeswar Pal.</p> },
          { title: 'B.Sc. in Mathematics', body: <p>Presidency University, Kolkata, India. 2017 to 2020. Founder member of the university’s Math Club.</p> },
        ]} />
      </Section>

      <Section n="03" label="Work" title="Research and writing">
        <Rows items={[
          { href: '/research', title: <PaperTitle />, body: <p>Preprint, November 2026, with Mason Adams, Prasit Bhattacharya and Alex Waugh.</p> },
          { href: '/resources#thesis', title: 'A Study on Generalized Notion of Blowing-up', body: <p>M.Sc. thesis, IISER Thiruvananthapuram, May 2023, supervised by Dr Sarbeswar Pal.</p> },
          { title: 'Reading project, IISER Kolkata', body: <p>Cohomology, algebraic geometry and their homological foundations, August 2023 to August 2024, with Dr. Swarnendu Datta and Dr. Arjun Paul.</p> },
          { href: '/resources', title: 'Lecture notes', body: <p>Topics in Topology, Modules and Homological Algebra, and Measure Theory and Integration.</p> },
        ]} />
      </Section>

      <Section n="04" label="Teaching" title="Teaching and seminars">
        <Rows items={[
          { href: '/teaching', title: 'New Mexico State University', body: <p>Grader, tutor and Math Lab assistant since Fall 2025, for courses from College Algebra to Calculus III.</p> },
          { title: 'Graduate Homotopy Theory Seminar', body: <p>Co-organizer, NMSU.</p> },
          { title: 'Introductory algebraic geometry and commutative algebra', body: <p>Lecture series, IIT Bhubaneswar, September to October 2024.</p> },
          { title: 'Introduction to Algebraic Geometry, From Varieties to Schemes', body: <p>Student seminar, Presidency University, Kolkata, 2024.</p> },
        ]} />
      </Section>

      <Section n="05" label="Recognition" title="Awards, exams and conferences">
        <Rows items={[
          { title: 'Awards and exams', body: list(['Qualified CSIR NET 2024–2025 in the Ph.D. section', 'All India Rank 363 in IIT JAM 2021', 'Qualified TIFR GS 1, with interview selection at TIFR CAM, Bangalore', 'Second prize for a poster at RKMVERI, July 2019', 'Selected for the Integrated Ph.D. program at KSOM', 'Selected for the MTTS Camp, Kolkata, 2019', 'Qualified for Pre-RMO and selected for RMO']) },
          { title: 'Conferences and schools', body: list(['Annual Foundation Schools II and III, IISER Thiruvananthapuram, June 2022 and June 2023', 'Frontier Symposium of Mathematics, IISER Thiruvananthapuram, 2022', '4th BRICS Conference, IISER Thiruvananthapuram', 'Mini MTTS Camp, RKMVC College, Rahara, December 2018 to January 2019']) },
        ]} />
      </Section>

      <Section n="06" label="Contact" title="Get in touch"
        lede={<p>Email <a href={`mailto:${site.email}`}>{site.email}</a>, or see the full <Link href="/curriculum-vitae">curriculum vitae</Link>.</p>}
        action={<Button href={`mailto:${site.email}`}>Write to Arannya</Button>} />
    </>
  )
}
