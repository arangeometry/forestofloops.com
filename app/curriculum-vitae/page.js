import Image from 'next/image'
import { Button, PageHead, Section } from '../../components/Kit'
import { site } from '../../lib/content'
import { crumbs, JsonLd, page } from '../../lib/seo'

export const metadata = page('/curriculum-vitae')

export default function CV() {
  return (
    <>
      <JsonLd data={crumbs('/curriculum-vitae')} />
      <PageHead title={<>Curriculum Vitae <span>&amp; Contact</span></>} />
      <Section n="01" label="Two pages, PDF" title="CV" action={<Button href={site.cv}>Open the PDF</Button>}>
        <div className="cv-pages">
          {[1, 2].map((n) => (
            <a key={n} href={`${site.cv}#page=${n}`}>
              <Image src={`/cv-page-${n}.png`} width={1075} height={1521} priority={n === 1} alt={`Page ${n} of the CV. Opens the PDF, which has readable text.`} />
            </a>
          ))}
        </div>
      </Section>
      <Section n="02" id="contact" label="Email" title="Contact" lede={<a className="big-link" href={`mailto:${site.email}`}>{site.email}</a>} />
    </>
  )
}
