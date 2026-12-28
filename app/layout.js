import { Fraunces, Inter_Tight, Martian_Mono } from 'next/font/google'
import './globals.css'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { site } from '../lib/content'
import { JsonLd, siteLd } from '../lib/seo'

const serif = Fraunces({ subsets: ['latin'], axes: ['opsz'], style: ['normal', 'italic'], variable: '--serif', display: 'swap' })
const sans = Inter_Tight({ subsets: ['latin', 'latin-ext'], style: ['normal', 'italic'], variable: '--sans', display: 'swap' })
const mono = Martian_Mono({ subsets: ['latin'], variable: '--mono', display: 'swap' })

export const metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.author} | ${site.name}`, template: `%s | ${site.name}` },
  description: site.description,
  authors: [{ name: site.author, url: site.url }],
  openGraph: { type: 'website', siteName: site.name, locale: 'en_US' },
  twitter: { card: 'summary_large_image' },
}

export const viewport = { themeColor: '#ffffff', colorScheme: 'light' }

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable} ${mono.variable}`}>
      <body id="top">
        <a className="skip" href="#main">Skip to content</a>
        <Header />
        <div className="frame">
          <main id="main">{children}</main>
          <Footer />
        </div>
        <JsonLd data={siteLd} />
      </body>
    </html>
  )
}
