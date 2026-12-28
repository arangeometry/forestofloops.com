import Image from 'next/image'
import { site } from '../../lib/content'

export const metadata = {
  title: 'Curriculum Vitae & Contact',
  description: 'Curriculum vitae and contact details for Arannya Bhattacherjee.',
  alternates: { canonical: '/curriculum-vitae' },
}

export default function CV() {
  return (
    <>
      <h1 className="plain-title">Curriculum Vitae &amp; Contact</h1>
      <div className="page">
        <div className="cv-head">
          <h2>CV</h2>
          <a href={site.cv}>Open the PDF</a>
        </div>
        <div className="cv-pages">
          {[1, 2].map((n) => (
            <a key={n} href={`${site.cv}#page=${n}`}>
              <Image src={`/cv-page-${n}.png`} width={1075} height={1520} sizes="(max-width: 760px) 92vw, 520px" priority={n === 1} alt={`Page ${n} of the CV. Opens the PDF, which has readable text.`} />
            </a>
          ))}
        </div>
        <h2>Contact</h2>
        <p><a href={`mailto:${site.email}`}>{site.email}</a></p>
      </div>
    </>
  )
}
