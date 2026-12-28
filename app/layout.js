import { Lato } from 'next/font/google'
import './globals.css'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { site } from '../lib/content'

const lato = Lato({ subsets: ['latin', 'latin-ext'], weight: ['300', '400', '700'], style: ['normal', 'italic'], variable: '--lato', display: 'swap' })

export const metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.author} | ${site.name}`, template: `%s | ${site.name}` },
  description: site.description,
  authors: [{ name: site.author, url: site.url }],
  openGraph: { type: 'website', siteName: site.name, locale: 'en_US' },
  twitter: { card: 'summary_large_image' },
}

export const viewport = { themeColor: '#212121', colorScheme: 'light' }

const person = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: site.author,
  url: site.url,
  jobTitle: 'PhD student in mathematics',
  affiliation: { '@type': 'CollegeOrUniversity', name: 'New Mexico State University' },
  knowsAbout: ['Chromatic homotopy theory', 'Equivariant homotopy theory', 'Algebraic topology', 'Algebraic geometry'],
  sameAs: [site.linkedin, site.github],
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={lato.variable}>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      </body>
    </html>
  )
}
