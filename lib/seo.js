import { questions, site } from './content'
import { drive, lectures } from './notes'

const pages = {
  '/': { title: { absolute: 'Arannya Bhattacherjee | Homotopy theory, NMSU' }, description: 'Arannya Bhattacherjee is a second-year PhD student in mathematics at New Mexico State University, working on chromatic and equivariant homotopy theory.' },
  '/about': { title: 'About Arannya Bhattacherjee', description: 'Who is Arannya Bhattacherjee? PhD student in mathematics at New Mexico State University: research, education, preprint, teaching, awards and contact details.' },
  '/research': { title: 'Research by Arannya Bhattacherjee', description: 'Preprint by Arannya Bhattacherjee with Mason Adams, Prasit Bhattacharya and Alex Waugh: new C₂-equivariant infinite families and the HF₂-Hurewicz image.' },
  '/resources': { title: 'Resources: lecture notes and thesis', description: 'Free lecture notes in topology, homological algebra and measure theory, a master’s thesis on blowing up, and short notes on projective spaces and Haar measure.' },
  '/curriculum-vitae': { title: 'Arannya Bhattacherjee: CV and contact', description: 'CV and email address of Arannya Bhattacherjee, PhD student in mathematics at New Mexico State University.' },
  '/teaching': { title: 'Teaching by Arannya Bhattacherjee', description: 'Courses graded, tutored and assisted by Arannya Bhattacherjee at New Mexico State University, from Fall 2025 to Fall 2026.' },
  '/explore': { title: 'Explore homotopy theory in pictures', description: 'Interactive 3D pictures of chromatic layers, C₂ symmetry, the Hopf map, the stable stems and blowing up, with short plain answers.' },
  '/explore/chromatic': { title: 'Homotopy through a prism', description: 'What is chromatic homotopy theory? An animation of its layers, each repeating in the rhythm of its own periodicity element vₙ.' },
  '/explore/symmetry': { title: 'A sphere with a symmetry', description: 'What is equivariant homotopy theory? Drag a 3D sphere with a C₂ symmetry, see its fixed points, and meet the Euler class a.' },
  '/explore/hopf': { title: 'The Hopf map in 3D', description: 'An interactive 3D picture of the Hopf fibration, and why its C₂-fixed points give multiplication by two.' },
  '/explore/forest': { title: 'Plant a loop', description: 'Grow a forest of loops, read off its fundamental group, and give it a C₂ symmetry.' },
  '/explore/stems': { title: 'The stable stems', description: 'The sizes of the first fifteen stable homotopy groups of spheres, and the pattern in every fourth one.' },
  '/explore/blowing-up': { title: 'Blowing up a point in 3D', description: 'An interactive 3D picture of how blowing up resolves the crossing of a nodal cubic curve.' },
}
export const paths = Object.keys(pages)

const card = { url: '/opengraph-image.png', width: 1200, height: 630, alt: 'Forest of Loops. Arannya Bhattacherjee, chromatic and equivariant homotopy theory.' }

export function page(path) {
  const p = pages[path]
  const t = p.title.absolute || p.title
  return {
    ...p,
    alternates: { canonical: path },
    openGraph: { type: path === '/' ? 'profile' : 'article', siteName: site.name, locale: 'en_US', url: path, title: t, description: p.description, images: [card] },
    twitter: { card: 'summary_large_image', title: t, description: p.description, images: [card] },
  }
}

export const JsonLd = ({ data }) => <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />

const me = { '@id': `${site.url}/#person` }
const nmsu = { '@type': 'CollegeOrUniversity', name: 'New Mexico State University', url: 'https://nmsu.edu' }

export const siteLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person', ...me, name: site.author, givenName: 'Arannya', familyName: 'Bhattacherjee', alternateName: ['Arannya', 'Arannya Bhattacharjee', 'arangeometry'], url: site.url, mainEntityOfPage: `${site.url}/about`, email: `mailto:${site.email}`,
      jobTitle: 'PhD student in mathematics', description: pages['/'].description, affiliation: nmsu,
      alumniOf: [
        { '@type': 'CollegeOrUniversity', name: 'Indian Institute of Science Education and Research Thiruvananthapuram' },
        { '@type': 'CollegeOrUniversity', name: 'Presidency University, Kolkata' },
      ],
      knowsAbout: ['Chromatic homotopy theory', 'Equivariant homotopy theory', 'Stable homotopy theory', 'Algebraic topology', 'Algebraic geometry'],
      sameAs: [site.linkedin, site.github, site.googleSite],
      homeLocation: { '@type': 'Place', name: 'Las Cruces, New Mexico, USA' },
      subjectOf: { '@id': 'https://arxiv.org/abs/2611.16462' },
    },
    { '@type': 'WebSite', '@id': `${site.url}/#website`, url: site.url, name: site.name, alternateName: ['Arannya Bhattacherjee', 'forestofloops.com'], description: pages['/'].description, inLanguage: 'en', author: me, publisher: me },
  ],
}

export const paperLd = {
  '@context': 'https://schema.org', '@type': 'ScholarlyArticle', '@id': 'https://arxiv.org/abs/2611.16462',
  headline: 'New C₂-equivariant infinite families and the HF₂-Hurewicz image',
  url: 'https://arxiv.org/abs/2611.16462', identifier: 'arXiv:2611.16462', datePublished: '2026-11-12',
  author: [{ '@type': 'Person', name: 'Mason Adams' }, { '@type': 'Person', name: 'Prasit Bhattacharya' }, { '@type': 'Person', ...me, name: site.author }, { '@type': 'Person', name: 'Alex Waugh' }],
  about: ['Equivariant homotopy theory', 'Stable homotopy groups of spheres', 'Hurewicz image'],
  encoding: { '@type': 'MediaObject', contentUrl: 'https://arxiv.org/pdf/2611.16462', encodingFormat: 'application/pdf' },
}

export const resourcesLd = {
  '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'Resources', url: `${site.url}/resources`, author: me,
  hasPart: [
    ...lectures.map((l) => ({ '@type': 'LearningResource', name: l.title, description: l.body, url: drive(l.id), learningResourceType: 'Lecture notes', educationalLevel: 'Graduate', author: me, isAccessibleForFree: true })),
    { '@type': 'Thesis', name: 'A Study on Generalized Notion of Blowing-up', url: drive('1tsQ6qRHcobIorDFvfkiKleDhfSzP0UNC'), datePublished: '2023-05', inSupportOf: 'M.Sc. in Mathematics', author: me },
    { '@type': 'LearningResource', name: 'Poincaré Duality and the Ring Structure of CPⁿ', url: drive('1TybtnIBBQE5LiUcr3rHsv9Zn8wlX8fWP'), learningResourceType: 'Project report', author: me },
    { '@type': 'LearningResource', name: 'Computation of the Cohomology Ring of RPⁿ', url: drive('1gDrpcX1TgBuKiqzaHYq9hvc3vic_9p38'), learningResourceType: 'Project report', author: me },
    { '@type': 'LearningResource', name: 'Haar Measure on Locally Compact Groups', url: drive('1ZvvxK0WVaR3Q_ZEpwemigV5jRJa2Y7wt'), learningResourceType: 'Project report', author: me },
  ],
}

export const faqLd = {
  '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: questions.map((x) => ({ '@type': 'Question', name: x.q, acceptedAnswer: { '@type': 'Answer', text: x.a } })),
}

export const profileLd = {
  '@context': 'https://schema.org', '@type': 'ProfilePage', url: `${site.url}/about`, name: pages['/about'].title,
  dateModified: '2026-12-29', isPartOf: { '@id': `${site.url}/#website` }, mainEntity: me,
}

export function crumbs(path) {
  if (path === '/' || !pages[path]) return null
  const parts = path.split('/').filter(Boolean)
  const trail = parts.map((_, i) => `/${parts.slice(0, i + 1).join('/')}`)
  return {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: ['/', ...trail].map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p === '/' ? site.name : pages[p].title, item: `${site.url}${p === '/' ? '' : p}` })),
  }
}
